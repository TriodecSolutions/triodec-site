import { describe, expect, test } from "bun:test";
import { geminiModelName } from "../src/lib/gemini-model";
import { sameSiteHttpUrl } from "../src/lib/public-url";
import {
  UNKNOWN_CLIENT_ADDRESS,
  clientAddressFrom,
  createSlidingWindowLimiter,
} from "../src/lib/request-guard";
import { applySecurityHeaders } from "../src/lib/security-headers";

describe("client address", () => {
  test("uses the platform real IP when proxy headers are trusted", () => {
    const visitorAddress = clientAddressFrom({
      trustProxyHeaders: true,
      realIp: "203.0.113.10",
      forwardedFor: "198.51.100.20, 10.0.0.1",
      socketAddress: "10.0.0.8",
    });

    expect(visitorAddress).toBe("203.0.113.10");
  });

  test("ignores a spoofed forwarded header when the process is not behind the platform proxy", () => {
    const visitorAddress = clientAddressFrom({
      trustProxyHeaders: false,
      realIp: "203.0.113.10",
      forwardedFor: "198.51.100.20",
      socketAddress: "127.0.0.1",
    });

    expect(visitorAddress).toBe("127.0.0.1");
  });

  test("falls back when no header is a plausible IP", () => {
    const visitorAddress = clientAddressFrom({
      trustProxyHeaders: true,
      realIp: "not-an-ip",
      forwardedFor: "also-bad",
      socketAddress: "",
    });

    expect(visitorAddress).toBe(UNKNOWN_CLIENT_ADDRESS);
  });
});

describe("sliding window limiter", () => {
  test("blocks once the event count reaches the maximum inside the window", () => {
    const contactLimiter = createSlidingWindowLimiter({
      windowMs: 1_000,
      maxEvents: 2,
      maxKeys: 10,
    });
    const firstVisitAt = 1_000;

    expect(contactLimiter.isLimited("203.0.113.10", firstVisitAt)).toBe(false);
    expect(contactLimiter.isLimited("203.0.113.10", firstVisitAt + 10)).toBe(false);
    expect(contactLimiter.isLimited("203.0.113.10", firstVisitAt + 20)).toBe(true);
  });

  test("allows a new event after the earlier ones age out", () => {
    const contactLimiter = createSlidingWindowLimiter({
      windowMs: 1_000,
      maxEvents: 1,
      maxKeys: 10,
    });

    expect(contactLimiter.isLimited("203.0.113.10", 1_000)).toBe(false);
    expect(contactLimiter.isLimited("203.0.113.10", 2_001)).toBe(false);
  });

  test("drops the oldest key when the map is full", () => {
    const contactLimiter = createSlidingWindowLimiter({
      windowMs: 10_000,
      maxEvents: 1,
      maxKeys: 1,
    });

    expect(contactLimiter.isLimited("203.0.113.10", 1_000)).toBe(false);
    expect(contactLimiter.isLimited("203.0.113.11", 1_100)).toBe(false);
    expect(contactLimiter.isLimited("203.0.113.10", 1_200)).toBe(false);
  });
});

describe("same-site URLs", () => {
  test("keeps an enquiry link on the site", () => {
    expect(sameSiteHttpUrl("https://triodec.com/contact.")).toBe("https://triodec.com/contact");
  });

  test("rejects an external host, credentials, and a javascript URL", () => {
    expect(sameSiteHttpUrl("https://evil.example/phish")).toBeNull();
    expect(sameSiteHttpUrl("https://user:pass@triodec.com/contact")).toBeNull();
    expect(sameSiteHttpUrl("javascript:alert(1)")).toBeNull();
  });
});

describe("gemini model name", () => {
  test("rejects a value that would change the request path", () => {
    expect(geminiModelName("gemini-3.5-flash-lite")).toBe("gemini-3.5-flash-lite");
    expect(geminiModelName("../other-host/model")).toBe("gemini-3.5-flash-lite");
    expect(geminiModelName("")).toBe("gemini-3.5-flash-lite");
  });
});

describe("security headers", () => {
  test("sets baseline headers and HSTS only for https", () => {
    const httpsHeaders = new Headers();
    applySecurityHeaders(httpsHeaders, "https://triodec.com/contact");
    expect(httpsHeaders.get("X-Content-Type-Options")).toBe("nosniff");
    expect(httpsHeaders.get("X-Frame-Options")).toBe("DENY");
    expect(httpsHeaders.get("Strict-Transport-Security")).toContain("max-age=63072000");

    const localHeaders = new Headers();
    applySecurityHeaders(localHeaders, "http://localhost:8080/");
    expect(localHeaders.get("Strict-Transport-Security")).toBeNull();
  });
});
