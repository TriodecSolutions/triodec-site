import type { PostBlock } from "@/data/posts";

export function slugifyHeading(text: string) {
  const plain = text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  const slug = plain
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
  return slug || "section";
}

export function headingIds(body: PostBlock[]) {
  const seen = new Map<string, number>();
  return body.map((block) => {
    if (block.type !== "h2" && block.type !== "h3") return "";
    const base = slugifyHeading(block.text);
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  });
}
