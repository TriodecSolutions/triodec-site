import { describe, expect, test } from "bun:test";
import {
  classifyBrowser,
  classifyDevice,
  classifySource,
  cleanUtm,
  cleanUtmValue,
  isSessionExpired,
  normalizePath,
  readAttribution,
} from "../src/lib/analytics-rules";
import {
  CONSENT_VERSION,
  isConsentCurrent,
  parseConsentCookie,
  readConsentCookieValue,
  serializeConsentCookie,
} from "../src/lib/consent";

describe("consent cookie", () => {
  test("round-trips a granted choice", () => {
    const encoded = serializeConsentCookie({
      version: CONSENT_VERSION,
      analytics: true,
      decidedOn: "2026-12-31",
    });
    expect(parseConsentCookie(encoded)).toEqual({
      version: CONSENT_VERSION,
      analytics: true,
      decidedOn: "2026-12-31",
    });
  });

  test("rejects a malformed cookie", () => {
    expect(parseConsentCookie("granted")).toBeNull();
    expect(parseConsentCookie("1:maybe:2026-12-31")).toBeNull();
    expect(parseConsentCookie("1:granted:31-12-2026")).toBeNull();
  });

  test("treats a 180-day-old choice as expired", () => {
    const record = parseConsentCookie("1:granted:2026-07-01");
    expect(isConsentCurrent(record, new Date("2026-12-31T00:00:00.000Z"))).toBe(false);
  });

  test("keeps a recent matching version", () => {
    const record = parseConsentCookie(`1:rejected:2026-12-01`);
    expect(isConsentCurrent(record, new Date("2026-12-31T00:00:00.000Z"))).toBe(true);
  });

  test("asks again when the policy version changes", () => {
    const record = parseConsentCookie("0:granted:2026-12-30");
    expect(isConsentCurrent(record, new Date("2026-12-31T00:00:00.000Z"))).toBe(false);
  });

  test("reads the consent cookie from a header", () => {
    const header = "theme=light; td_consent=1:granted:2026-12-30; other=1";
    expect(parseConsentCookie(readConsentCookieValue(header))?.analytics).toBe(true);
  });
});

describe("paths, sources, and campaigns", () => {
  test("keeps a pathname and drops query and hash", () => {
    expect(normalizePath("/about?utm_source=test#team")).toBe("/about");
  });

  test("rejects a path that is not a site pathname", () => {
    expect(normalizePath("https://triodec.com/about")).toBeNull();
    expect(normalizePath("about")).toBeNull();
  });

  test("drops a UTM value that contains an email address", () => {
    expect(cleanUtmValue("hello@example.com")).toBeNull();
    expect(cleanUtm({ utm_source: "newsletter", utm_campaign: "a@b.co" })).toEqual({
      utm_source: "newsletter",
    });
  });

  test("classifies campaign, referral, and direct visits", () => {
    expect(classifySource({ utm: { utm_source: "test" }, referrerHost: "example.com" })).toBe(
      "test",
    );
    expect(classifySource({ utm: {}, referrerHost: "news.example" })).toBe("referral");
    expect(classifySource({ utm: {}, referrerHost: null })).toBe("direct");
  });

  test("keeps the first landing query and ignores same-site referrers", () => {
    expect(
      readAttribution({
        search: "?utm_source=test&utm_medium=handoff&utm_campaign=consent",
        referrer: "https://localhost:8080/about",
        currentHost: "localhost",
      }),
    ).toEqual({
      referrerHost: null,
      utm: {
        utm_source: "test",
        utm_medium: "handoff",
        utm_campaign: "consent",
      },
    });
  });

  test("records an external referrer host", () => {
    expect(
      readAttribution({
        search: "",
        referrer: "https://news.example/story?id=1",
        currentHost: "localhost",
      }).referrerHost,
    ).toBe("news.example");
  });
});

describe("browser, device, and session expiry", () => {
  test("reduces a user agent to a broad browser and device", () => {
    const iphone =
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
    expect(classifyBrowser(iphone)).toBe("safari");
    expect(classifyDevice(iphone)).toBe("mobile");
    expect(
      classifyBrowser(
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      ),
    ).toBe("chrome");
  });

  test("expires a session after 30 minutes of inactivity", () => {
    const now = Date.parse("2026-12-31T12:00:00.000Z");
    expect(isSessionExpired("2026-12-31T11:29:00.000Z", now)).toBe(true);
    expect(isSessionExpired("2026-12-31T11:50:00.000Z", now)).toBe(false);
  });
});
