import { useEffect, useSyncExternalStore } from "react";
import { analyticsAllowed, subscribeConsent } from "@/lib/consent";
import { tawkIds } from "@/lib/consent-client";

function useAnalyticsAllowed() {
  return useSyncExternalStore(subscribeConsent, analyticsAllowed, () => false);
}

export function TawkWidget() {
  const allowed = useAnalyticsAllowed();

  useEffect(() => {
    if (!allowed) return;
    const ids = tawkIds();
    if (!ids || document.getElementById("tawk-widget")) return;

    const win = window as Window & { Tawk_API?: Record<string, unknown>; Tawk_LoadStart?: Date };
    win.Tawk_API = win.Tawk_API || {};
    win.Tawk_LoadStart = new Date();

    const script = document.createElement("script");
    script.id = "tawk-widget";
    script.async = true;
    script.src = `https://embed.tawk.to/${ids.propertyId}/${ids.widgetId}`;
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");
    document.body.appendChild(script);
  }, [allowed]);

  return null;
}
