import { useEffect, useRef } from "react";
import { useRouter } from "@tanstack/react-router";
import { trackActivity, trackPageView } from "@/lib/analytics";
import { normalizePath, readAttribution } from "@/lib/analytics-rules";
import {
  analyticsAllowed,
  getRememberedAttribution,
  rememberAttribution,
  subscribeConsent,
} from "@/lib/consent";
import { enqueueTracking, loadGoogleAnalytics } from "@/lib/consent-client";

// Held in page memory only. Nothing is sent or stored until the visitor consents.
function captureAttribution() {
  rememberAttribution(
    readAttribution({
      search: window.location.search,
      referrer: document.referrer,
      currentHost: window.location.hostname,
    }),
  );
}

if (typeof window !== "undefined") captureAttribution();

export function AnalyticsTracker() {
  const router = useRouter();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    captureAttribution();
    const sendCurrentPage = () => {
      if (!analyticsAllowed()) {
        lastPath.current = null;
        return;
      }

      loadGoogleAnalytics();

      const path = normalizePath(
        router.state.resolvedLocation?.pathname ?? router.state.location.pathname,
      );
      if (!path || lastPath.current === path) return;
      lastPath.current = path;

      const attribution = getRememberedAttribution();
      void enqueueTracking(() =>
        trackPageView({
          data: {
            viewId: crypto.randomUUID(),
            path,
            referrerHost: attribution.referrerHost,
            utm: attribution.utm,
          },
        }),
      );
    };

    sendCurrentPage();
    const unsubscribeRouter = router.subscribe("onResolved", sendCurrentPage);
    const unsubscribeConsent = subscribeConsent(sendCurrentPage);

    const onVisibility = () => {
      if (document.visibilityState !== "hidden" || !analyticsAllowed()) return;
      void enqueueTracking(() => trackActivity({ data: {} }));
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      unsubscribeRouter();
      unsubscribeConsent();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [router]);

  return null;
}
