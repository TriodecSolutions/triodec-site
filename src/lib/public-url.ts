import { site } from "@/data/site";

const siteHost = new URL(site.url).hostname.toLowerCase();

function allowedHost(hostname: string) {
  const host = hostname.toLowerCase();
  return (
    host === siteHost || host === `www.${siteHost}` || host === "localhost" || host === "127.0.0.1"
  );
}

/** Absolute http(s) URL on this site. Rejects other hosts, credentials, and non-http protocols. */
export function sameSiteHttpUrl(value: string) {
  const candidate = value.trim().replace(/[),.;!?]+$/g, "");
  if (!candidate) return null;

  try {
    const url = new URL(candidate);
    if (url.username || url.password) return null;
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    if (!allowedHost(url.hostname)) return null;
    return url.toString();
  } catch {
    return null;
  }
}
