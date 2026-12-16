import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildLlmsTxt, buildSitemapXml } from "../src/lib/generate-public-seo";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");

mkdirSync(publicDir, { recursive: true });

const llmsPath = path.join(publicDir, "llms.txt");
const sitemapPath = path.join(publicDir, "sitemap.xml");

writeFileSync(llmsPath, buildLlmsTxt(), "utf8");
writeFileSync(sitemapPath, buildSitemapXml(), "utf8");

console.log(`Wrote ${path.relative(root, llmsPath)}`);
console.log(`Wrote ${path.relative(root, sitemapPath)}`);
