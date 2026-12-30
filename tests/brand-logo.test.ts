import { describe, expect, test } from "bun:test";
import { organizationJsonLd } from "../src/lib/seo";

describe("organization logo", () => {
  test("points at the hosted navy wordmark with its real pixel size", () => {
    const logo = organizationJsonLd().logo as {
      url: string;
      width: number;
      height: number;
    };

    expect(logo.url).toBe("https://triodec.com/logo.png");
    expect(logo.width).toBe(1080);
    expect(logo.height).toBe(266);
  });

  test("does not publish the street address", () => {
    const json = JSON.stringify(organizationJsonLd());
    expect(json).not.toMatch(/Chinar|Prahlad Nagar|380015|streetAddress|postalCode/);
    expect(json).toContain("Ahmedabad");
  });
});
