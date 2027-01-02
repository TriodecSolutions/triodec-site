import { describe, expect, test } from "bun:test";
import { jsonLdHtml } from "../src/lib/seo";

describe("JSON-LD serialization", () => {
  test("escapes script-breakout sequences in string values", () => {
    const html = jsonLdHtml({ name: "</script><script>alert(1)</script>" });

    expect(html.toLowerCase()).not.toContain("</script");
    expect(html).toContain("\\u003c/script\\u003e");
  });

  test("escapes &, <, and > while round-tripping through JSON.parse", () => {
    const data = { "@type": "Organization", name: "A & B <Industries>" };
    const html = jsonLdHtml(data);

    expect(html).not.toContain("&");
    expect(JSON.parse(html)).toEqual(data);
  });
});
