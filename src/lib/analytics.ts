import { createServerFn } from "@tanstack/react-start";
import {
  deleteCookie,
  getCookie,
  getRequestHeaders,
  getRequestIP,
  getRequestProtocol,
  setCookie,
} from "@tanstack/react-start/server";
import { z } from "zod";
import {
  CONSENT_MAX_AGE_SECONDS,
  SESSION_MAX_AGE_SECONDS,
  VISITOR_MAX_AGE_SECONDS,
  cleanUtm,
  isUuid,
  normalizePath,
} from "@/lib/analytics-rules";
import {
  CONSENT_COOKIE,
  CONSENT_VERSION,
  SESSION_COOKIE,
  VISITOR_COOKIE,
  isConsentCurrent,
  parseConsentCookie,
  serializeConsentCookie,
  todayStamp,
} from "@/lib/consent";
import {
  UNKNOWN_CLIENT_ADDRESS,
  clientAddressFrom,
  createSlidingWindowLimiter,
} from "@/lib/request-guard";

const trackingLimiter = createSlidingWindowLimiter({
  windowMs: 10 * 60 * 1000,
  maxEvents: 180,
  maxKeys: 5_000,
});
const unknownTrackingLimiter = createSlidingWindowLimiter({
  windowMs: 10 * 60 * 1000,
  maxEvents: 400,
  maxKeys: 8,
});

const utmSchema = z
  .object({
    utm_source: z.string().max(120).optional(),
    utm_medium: z.string().max(120).optional(),
    utm_campaign: z.string().max(120).optional(),
    utm_term: z.string().max(120).optional(),
    utm_content: z.string().max(120).optional(),
  })
  .optional()
  .default({});

const pageViewSchema = z.object({
  viewId: z.string().uuid(),
  path: z.string().min(1).max(200),
  referrerHost: z.string().max(253).nullable().optional(),
  utm: utmSchema,
});

const consentSchema = z.object({
  analytics: z.boolean(),
});

type TrackingResult = { ok: true } | { ok: false };

function clientAddress() {
  try {
    const headers = getRequestHeaders();
    return clientAddressFrom({
      trustProxyHeaders: process.env.VERCEL === "1",
      realIp: headers.get("x-real-ip"),
      forwardedFor: headers.get("x-forwarded-for"),
      socketAddress: getRequestIP(),
    });
  } catch {
    return UNKNOWN_CLIENT_ADDRESS;
  }
}

function isTrackingRateLimited() {
  const address = clientAddress();
  const limiter = address === UNKNOWN_CLIENT_ADDRESS ? unknownTrackingLimiter : trackingLimiter;
  return limiter.isLimited(address);
}

function requestIsHttps() {
  try {
    return getRequestProtocol() === "https";
  } catch {
    return false;
  }
}

function cookieBase(httpOnly: boolean, maxAge: number) {
  return {
    path: "/",
    sameSite: "lax" as const,
    secure: requestIsHttps(),
    httpOnly,
    maxAge,
  };
}

function currentConsent() {
  const record = parseConsentCookie(getCookie(CONSENT_COOKIE));
  return isConsentCurrent(record) ? record : null;
}

function analyticsGranted() {
  return currentConsent()?.analytics === true;
}

function userAgent() {
  try {
    return getRequestHeaders().get("user-agent");
  } catch {
    return null;
  }
}

function setConsentCookie(analytics: boolean) {
  setCookie(
    CONSENT_COOKIE,
    serializeConsentCookie({
      version: CONSENT_VERSION,
      analytics,
      decidedOn: todayStamp(),
    }),
    cookieBase(false, CONSENT_MAX_AGE_SECONDS),
  );
}

function setAnalyticsCookies(visitorId: string, sessionId: string) {
  setCookie(VISITOR_COOKIE, visitorId, cookieBase(true, VISITOR_MAX_AGE_SECONDS));
  setCookie(SESSION_COOKIE, sessionId, cookieBase(true, SESSION_MAX_AGE_SECONDS));
}

function clearAnalyticsCookies() {
  const options = { path: "/", sameSite: "lax" as const, secure: requestIsHttps() };
  deleteCookie(VISITOR_COOKIE, options);
  deleteCookie(SESSION_COOKIE, options);
}

function safeHost(value: string | null | undefined) {
  const host = value?.trim().toLowerCase() ?? "";
  if (
    !host ||
    host.length > 253 ||
    host.includes("/") ||
    host.includes("@") ||
    host.includes(" ")
  ) {
    return null;
  }
  return host;
}

export const saveConsent = createServerFn({ method: "POST" })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<TrackingResult> => {
    const parsed = consentSchema.safeParse(data);
    if (!parsed.success) return { ok: false };

    try {
      setConsentCookie(parsed.data.analytics);

      if (parsed.data.analytics) {
        return { ok: true };
      }

      const visitorId = getCookie(VISITOR_COOKIE);
      clearAnalyticsCookies();

      if (!isUuid(visitorId) || isTrackingRateLimited()) {
        return { ok: true };
      }

      try {
        const { recordConsentWithdrawal } = await import("./analytics-store.server");
        await recordConsentWithdrawal(visitorId);
      } catch (error) {
        console.error(
          "analytics consent update failed",
          error instanceof Error ? error.name : "unknown",
        );
      }

      return { ok: true };
    } catch (error) {
      console.error("saveConsent failed", error instanceof Error ? error.name : "unknown");
      return { ok: false };
    }
  });

export const trackPageView = createServerFn({ method: "POST" })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<TrackingResult> => {
    if (!analyticsGranted()) return { ok: false };
    if (isTrackingRateLimited()) return { ok: false };

    const parsed = pageViewSchema.safeParse(data);
    if (!parsed.success) return { ok: false };

    const path = normalizePath(parsed.data.path);
    if (!path) return { ok: false };

    try {
      const existingVisitor = getCookie(VISITOR_COOKIE);
      const visitorId = isUuid(existingVisitor) ? existingVisitor : crypto.randomUUID();
      const { recordPageView } = await import("./analytics-store.server");
      const recorded = await recordPageView({
        viewId: parsed.data.viewId,
        path,
        visitorId,
        referrerHost: safeHost(parsed.data.referrerHost),
        utm: cleanUtm(parsed.data.utm ?? {}),
        userAgent: userAgent(),
      });
      if (!recorded) return { ok: false };

      setAnalyticsCookies(recorded.visitorId, recorded.sessionId);
      return { ok: true };
    } catch (error) {
      console.error("trackPageView failed", error instanceof Error ? error.name : "unknown");
      return { ok: false };
    }
  });

export const trackActivity = createServerFn({ method: "POST" })
  .validator((input: unknown) => input)
  .handler(async (): Promise<TrackingResult> => {
    if (!analyticsGranted()) return { ok: false };
    if (isTrackingRateLimited()) return { ok: false };

    const visitorId = getCookie(VISITOR_COOKIE);
    const sessionId = getCookie(SESSION_COOKIE);
    if (!isUuid(visitorId) || !isUuid(sessionId)) return { ok: false };

    try {
      const { touchActiveSession } = await import("./analytics-store.server");
      const touched = await touchActiveSession(visitorId, sessionId);
      if (!touched) return { ok: false };
      setAnalyticsCookies(visitorId, sessionId);
      return { ok: true };
    } catch (error) {
      console.error("trackActivity failed", error instanceof Error ? error.name : "unknown");
      return { ok: false };
    }
  });
