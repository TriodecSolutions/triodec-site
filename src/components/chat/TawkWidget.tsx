import { useEffect } from "react";

const ID = /^[a-zA-Z0-9]{8,32}$/;

function tawkEnabled() {
  const flag = import.meta.env.VITE_TAWK_ENABLED?.trim().toLowerCase() ?? "";
  return flag !== "false" && flag !== "0" && flag !== "off";
}

function tawkIds() {
  if (!tawkEnabled()) return null;
  const propertyId = import.meta.env.VITE_TAWK_PROPERTY_ID?.trim() ?? "";
  const widgetId = import.meta.env.VITE_TAWK_WIDGET_ID?.trim() ?? "";
  if (!ID.test(propertyId) || !ID.test(widgetId)) return null;
  return { propertyId, widgetId };
}

export function TawkWidget() {
  useEffect(() => {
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
  }, []);

  return null;
}
