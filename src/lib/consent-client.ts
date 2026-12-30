import { saveConsent } from "@/lib/analytics";
import { analyticsAllowed, readClientConsent, writeConsentCookie } from "@/lib/consent";
import { googleMeasurementId } from "@/lib/seo";

const GA_SCRIPT_ID = "td-ga";
const TAWK_ID = /^[a-zA-Z0-9]{8,32}$/;

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

let sendChain: Promise<void> = Promise.resolve();
let consentGeneration = 0;
let googleAnalyticsPaused = false;

/** Consent changes and tracking requests share one queue, so they reach the server in order. */
function enqueue(task: () => Promise<void>) {
  sendChain = sendChain.then(task).catch(() => {
    // Tracking must never interrupt the page.
  });
  return sendChain;
}

/** Queued events are dropped if the visitor changes their choice before they are sent. */
export function enqueueTracking(task: () => Promise<unknown>) {
  const generation = consentGeneration;
  return enqueue(async () => {
    if (generation !== consentGeneration || !analyticsAllowed()) return;
    await task();
  });
}

export function tawkIds() {
  const flag = import.meta.env.VITE_TAWK_ENABLED?.trim().toLowerCase() ?? "";
  if (flag === "false" || flag === "0" || flag === "off") return null;
  const propertyId = import.meta.env.VITE_TAWK_PROPERTY_ID?.trim() ?? "";
  const widgetId = import.meta.env.VITE_TAWK_WIDGET_ID?.trim() ?? "";
  if (!TAWK_ID.test(propertyId) || !TAWK_ID.test(widgetId)) return null;
  return { propertyId, widgetId };
}

function setGoogleAnalyticsDisabled(measurementId: string, disabled: boolean) {
  (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = disabled;
}

function clearGoogleAnalyticsCookies() {
  const names = document.cookie
    .split(";")
    .map((part) => part.trim().split("=")[0] ?? "")
    .filter((name) => name.startsWith("_ga") || name === "_gid");
  // Google Analytics usually sets its cookies on the parent domain.
  const labels = location.hostname.split(".");
  const domains = [""];
  for (let index = 0; index < labels.length - 1; index += 1) {
    domains.push(`; Domain=.${labels.slice(index).join(".")}`);
  }
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; Path=/; Max-Age=0${domain}`;
    }
  }
}

function disableGoogleAnalytics() {
  const measurementId = googleMeasurementId();
  if (measurementId) {
    setGoogleAnalyticsDisabled(measurementId, true);
    googleAnalyticsPaused = true;
  }
  clearGoogleAnalyticsCookies();
}

export function loadGoogleAnalytics() {
  const measurementId = googleMeasurementId();
  if (!measurementId) return;
  setGoogleAnalyticsDisabled(measurementId, false);

  const win = window as AnalyticsWindow;
  if (document.getElementById(GA_SCRIPT_ID)) {
    if (googleAnalyticsPaused) {
      googleAnalyticsPaused = false;
      win.gtag?.("config", measurementId);
    }
    return;
  }

  win.dataLayer = win.dataLayer || [];
  win.gtag = function gtag() {
    // gtag.js only reads commands pushed as an Arguments object.
    // eslint-disable-next-line prefer-rest-params
    win.dataLayer?.push(arguments);
  };
  win.gtag("js", new Date());
  win.gtag("config", measurementId);

  const script = document.createElement("script");
  script.id = GA_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);
}

export async function applyConsentChoice(analytics: boolean) {
  const previous = readClientConsent();
  if (previous?.analytics === analytics) return;

  const withdrawing = previous?.analytics === true && !analytics;
  const reloadAfterWithdraw = withdrawing && Boolean(document.getElementById("tawk-widget"));

  consentGeneration += 1;
  // Queue the save before notifying listeners, so the first page view follows it.
  const saved = enqueue(async () => {
    await saveConsent({ data: { analytics } });
  });
  writeConsentCookie(analytics);

  if (withdrawing) disableGoogleAnalytics();

  await saved;
  if (reloadAfterWithdraw) window.location.reload();
}
