import { CONSENT_MAX_AGE_SECONDS, type Attribution } from "./analytics-rules";

export const CONSENT_COOKIE = "td_consent";
export const VISITOR_COOKIE = "td_vid";
export const SESSION_COOKIE = "td_sid";
export const CONSENT_VERSION = "1";
export const COOKIE_PREFERENCES_EVENT = "td:cookie-preferences";

export type ConsentChoice = "granted" | "rejected";

export type ConsentRecord = {
  version: string;
  analytics: boolean;
  decidedOn: string;
};

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

type Listener = () => void;

const listeners = new Set<Listener>();
let cachedConsent: ConsentRecord | null | undefined;
let memoryAttribution: Attribution | null = null;

function emit() {
  for (const listener of listeners) listener();
}

export function todayStamp(now = new Date()) {
  return now.toISOString().slice(0, 10);
}

export function serializeConsentCookie(record: ConsentRecord) {
  const choice: ConsentChoice = record.analytics ? "granted" : "rejected";
  return `${record.version}:${choice}:${record.decidedOn}`;
}

export function parseConsentCookie(value: string | null | undefined): ConsentRecord | null {
  if (!value) return null;
  let decoded = value;
  try {
    decoded = decodeURIComponent(value);
  } catch {
    decoded = value;
  }
  const [version, choice, decidedOn, extra] = decoded.split(":");
  if (extra !== undefined) return null;
  if (!version || (choice !== "granted" && choice !== "rejected") || !decidedOn) return null;
  if (!DATE_PATTERN.test(decidedOn)) return null;
  return {
    version,
    analytics: choice === "granted",
    decidedOn,
  };
}

export function isConsentCurrent(record: ConsentRecord | null, now = new Date()) {
  if (!record) return false;
  if (record.version !== CONSENT_VERSION) return false;
  const decided = Date.parse(`${record.decidedOn}T00:00:00.000Z`);
  if (!Number.isFinite(decided)) return false;
  return now.getTime() - decided < CONSENT_MAX_AGE_SECONDS * 1000;
}

export function readConsentCookieValue(cookieHeader: string) {
  const match = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${CONSENT_COOKIE}=`));
  if (!match) return null;
  return match.slice(CONSENT_COOKIE.length + 1);
}

function cookieSecureSuffix() {
  if (typeof location === "undefined") return "";
  return location.protocol === "https:" ? "; Secure" : "";
}

export function writeConsentCookie(analytics: boolean, now = new Date()) {
  const record: ConsentRecord = {
    version: CONSENT_VERSION,
    analytics,
    decidedOn: todayStamp(now),
  };
  cachedConsent = record;
  if (typeof document !== "undefined") {
    document.cookie = `${CONSENT_COOKIE}=${serializeConsentCookie(record)}; Path=/; Max-Age=${CONSENT_MAX_AGE_SECONDS}; SameSite=Lax${cookieSecureSuffix()}`;
  }
  emit();
  return record;
}

export function readClientConsent() {
  if (typeof document === "undefined") return null;
  if (cachedConsent !== undefined) {
    return isConsentCurrent(cachedConsent) ? cachedConsent : null;
  }
  const parsed = parseConsentCookie(readConsentCookieValue(document.cookie));
  cachedConsent = isConsentCurrent(parsed) ? parsed : null;
  return cachedConsent;
}

export function subscribeConsent(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function analyticsAllowed() {
  return readClientConsent()?.analytics === true;
}

export function openCookiePreferences() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(COOKIE_PREFERENCES_EVENT));
}

export function rememberAttribution(attribution: Attribution) {
  if (!memoryAttribution) memoryAttribution = attribution;
  return memoryAttribution;
}

export function getRememberedAttribution(): Attribution {
  return memoryAttribution ?? { referrerHost: null, utm: {} };
}
