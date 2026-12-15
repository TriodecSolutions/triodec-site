const SECURITY_HEADERS: ReadonlyArray<readonly [string, string]> = [
  ["X-Content-Type-Options", "nosniff"],
  ["Referrer-Policy", "strict-origin-when-cross-origin"],
  ["X-Frame-Options", "DENY"],
  ["Permissions-Policy", "camera=(), geolocation=(), payment=()"],
];

export function applySecurityHeaders(headers: Headers, requestUrl?: string) {
  for (const [name, value] of SECURITY_HEADERS) {
    headers.set(name, value);
  }
  if (requestUrl?.startsWith("https:")) {
    headers.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains");
  }
}
