export const SESSION_IDLE_MS = 30 * 60 * 1000;
export const CONSENT_MAX_AGE_SECONDS = 180 * 24 * 60 * 60;
export const VISITOR_MAX_AGE_SECONDS = CONSENT_MAX_AGE_SECONDS;
export const SESSION_MAX_AGE_SECONDS = 30 * 60;

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

export type UtmKey = (typeof UTM_KEYS)[number];
export type UtmValues = Partial<Record<UtmKey, string>>;

export type Attribution = {
  referrerHost: string | null;
  utm: UtmValues;
};

export function isUuid(value: string | null | undefined): value is string {
  return Boolean(value && UUID_PATTERN.test(value));
}

export function isSessionExpired(
  lastActivityAt: Date | string | number,
  now: number = Date.now(),
  idleMs: number = SESSION_IDLE_MS,
) {
  const timestamp = new Date(lastActivityAt).getTime();
  if (!Number.isFinite(timestamp)) return true;
  return now - timestamp >= idleMs;
}

export function normalizePath(path: string | null | undefined) {
  if (!path) return null;
  const trimmed = path.trim();
  if (!trimmed.startsWith("/")) return null;
  const pathname = trimmed.split("?")[0]?.split("#")[0] ?? "";
  if (!pathname.startsWith("/") || pathname.length > 200) return null;
  if (pathname.includes("://") || pathname.includes("\\")) return null;
  return pathname;
}

export function cleanUtmValue(value: string | null | undefined) {
  const trimmed = value?.trim() ?? "";
  if (!trimmed || trimmed.length > 120 || trimmed.includes("@")) return null;
  return trimmed;
}

export function cleanUtm(
  input: Record<string, string | null | undefined> | null | undefined,
): UtmValues {
  const utm: UtmValues = {};
  if (!input) return utm;
  for (const key of UTM_KEYS) {
    const cleaned = cleanUtmValue(input[key]);
    if (cleaned) utm[key] = cleaned;
  }
  return utm;
}

export function hostFromReferrer(referrer: string | null | undefined) {
  const value = referrer?.trim() ?? "";
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url.hostname.toLowerCase() || null;
  } catch {
    return null;
  }
}

export function externalReferrerHost(
  referrer: string | null | undefined,
  currentHost: string | null | undefined,
) {
  const host = hostFromReferrer(referrer);
  if (!host) return null;
  const current = currentHost?.trim().toLowerCase() ?? "";
  if (
    current &&
    (host === current || host.endsWith(`.${current}`) || current.endsWith(`.${host}`))
  ) {
    return null;
  }
  return host;
}

export function classifySource(input: { utm: UtmValues; referrerHost: string | null }) {
  if (input.utm.utm_source) return input.utm.utm_source;
  if (input.referrerHost) return "referral";
  return "direct";
}

export function classifyBrowser(userAgent: string | null | undefined) {
  const value = userAgent?.toLowerCase() ?? "";
  if (!value) return "other";
  if (value.includes("edg/")) return "edge";
  if (value.includes("firefox/") || value.includes("fxios/")) return "firefox";
  if (
    (value.includes("safari/") || value.includes("iphone") || value.includes("ipad")) &&
    !value.includes("chrome/") &&
    !value.includes("chromium/") &&
    !value.includes("crios/") &&
    !value.includes("android")
  ) {
    return "safari";
  }
  if (value.includes("chrome/") || value.includes("crios/") || value.includes("chromium/")) {
    return "chrome";
  }
  return "other";
}

export function classifyDevice(userAgent: string | null | undefined) {
  const value = userAgent?.toLowerCase() ?? "";
  if (!value) return "desktop";
  if (
    value.includes("ipad") ||
    value.includes("tablet") ||
    (value.includes("android") && !value.includes("mobi"))
  ) {
    return "tablet";
  }
  if (value.includes("mobi") || value.includes("iphone") || value.includes("android")) {
    return "mobile";
  }
  return "desktop";
}

export function readAttribution(input: {
  search: string;
  referrer: string;
  currentHost: string;
}): Attribution {
  const params = new URLSearchParams(
    input.search.startsWith("?") ? input.search.slice(1) : input.search,
  );
  return {
    referrerHost: externalReferrerHost(input.referrer, input.currentHost),
    utm: cleanUtm({
      utm_source: params.get("utm_source"),
      utm_medium: params.get("utm_medium"),
      utm_campaign: params.get("utm_campaign"),
      utm_term: params.get("utm_term"),
      utm_content: params.get("utm_content"),
    }),
  };
}
