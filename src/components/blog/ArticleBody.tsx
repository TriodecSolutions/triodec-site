import type { ReactNode } from "react";
import { Check } from "lucide-react";
import type { PostBlock } from "@/data/posts";
import { headingIds } from "@/lib/blog-headings";

const LINK_PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)/g;

function isInternalHref(href: string) {
  return href.startsWith("/") && !href.startsWith("//") && !href.startsWith("/\\");
}

function ContentLink({ href, children }: { href: string; children: ReactNode }) {
  const className =
    "font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary";
  if (isInternalHref(href)) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  let url: URL | null = null;
  try {
    url = new URL(href);
  } catch {
    url = null;
  }
  if (!url || (url.protocol !== "https:" && url.protocol !== "http:")) {
    return <>{children}</>;
  }
  return (
    <a href={url.href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function RichText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  const pattern = new RegExp(LINK_PATTERN.source, "g");
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));
    nodes.push(
      <ContentLink key={key} href={match[2]}>
        {match[1]}
      </ContentLink>,
    );
    key += 1;
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  if (nodes.length === 0) return <>{text}</>;
  return <>{nodes}</>;
}

export function TableOfContents({ body }: { body: PostBlock[] }) {
  const ids = headingIds(body);
  const items = body.flatMap((block, index) =>
    block.type === "h2" ? [{ id: ids[index], text: block.text }] : [],
  );
  if (items.length < 4) return null;
  return (
    <nav
      aria-label="Table of contents"
      className="mb-10 rounded-2xl border border-border bg-card p-5 shadow-soft"
    >
      <div className="caption-mono text-primary">In this article</div>
      <ol className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="text-sm leading-snug text-foreground/80 hover:text-primary"
            >
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function renderBlock(block: PostBlock, index: number, headingId: string) {
  switch (block.type) {
    case "h2":
      return (
        <h2
          key={index}
          id={headingId}
          className={`${index === 0 ? "mt-0" : "mt-12"} scroll-mt-28 font-display text-2xl font-semibold tracking-tight text-ink-deep md:text-3xl`}
        >
          <RichText text={block.text} />
        </h2>
      );
    case "h3":
      return (
        <h3
          key={index}
          id={headingId}
          className="mt-8 scroll-mt-28 font-display text-xl font-semibold tracking-tight text-ink-deep md:text-2xl"
        >
          <RichText text={block.text} />
        </h3>
      );
    case "p":
      return (
        <p key={index} className="text-base leading-[1.75] text-foreground/85 md:text-[17px]">
          <RichText text={block.text} />
        </p>
      );
    case "ul":
      return (
        <ul key={index} className="space-y-2.5 pl-1">
          {block.items.map((item, itemIndex) => (
            <li
              key={itemIndex}
              className="relative pl-6 text-[15px] leading-relaxed text-foreground/85 md:text-base"
            >
              <span className="absolute left-0 top-[0.65em] size-1.5 rounded-full bg-primary" />
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol key={index} className="space-y-3 pl-1">
          {block.items.map((item, itemIndex) => (
            <li
              key={itemIndex}
              className="relative pl-9 text-[15px] leading-relaxed text-foreground/85 md:text-base"
            >
              <span className="absolute left-0 top-0 grid size-6 place-items-center rounded-full bg-primary/10 text-[11px] font-semibold text-primary">
                {itemIndex + 1}
              </span>
              <RichText text={item} />
            </li>
          ))}
        </ol>
      );
    case "checklist":
      return (
        <ul key={index} className="space-y-2.5">
          {block.items.map((item, itemIndex) => (
            <li
              key={itemIndex}
              className="flex gap-3 text-[15px] leading-relaxed text-foreground/85 md:text-base"
            >
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                <Check className="size-3" aria-hidden />
              </span>
              <span>
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "table":
      return (
        <figure key={index} className="my-2">
          {block.caption && (
            <figcaption className="mb-2 text-sm font-medium text-foreground">
              {block.caption}
            </figcaption>
          )}
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-primary/[0.05]">
                  {block.headers.map((header) => (
                    <th
                      key={header}
                      scope="col"
                      className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground"
                    >
                      <RichText text={header} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rowIndex) => (
                  <tr key={rowIndex} className="border-t border-border">
                    {row.map((cell, cellIndex) =>
                      cellIndex === 0 ? (
                        <th
                          key={cellIndex}
                          scope="row"
                          className="px-4 py-3 align-top font-medium text-foreground"
                        >
                          <RichText text={cell} />
                        </th>
                      ) : (
                        <td
                          key={cellIndex}
                          className="px-4 py-3 align-top leading-relaxed text-foreground/85"
                        >
                          <RichText text={cell} />
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </figure>
      );
    case "quote":
      return (
        <blockquote
          key={index}
          className="my-2 border-l-2 border-primary/60 bg-primary/[0.04] py-3 pl-5 pr-4 font-display text-lg italic leading-relaxed text-ink-deep md:text-xl"
        >
          “<RichText text={block.text} />”
          {block.cite && (
            <footer className="mt-2 font-sans text-[11px] not-italic uppercase tracking-[0.18em] text-muted-foreground">
              — {block.cite}
            </footer>
          )}
        </blockquote>
      );
    case "callout":
      return (
        <aside
          key={index}
          className="my-2 rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/[0.06] to-primary/[0.02] p-6 shadow-[0_18px_40px_-28px_rgba(4,102,200,0.4)]"
        >
          <div className="caption-mono text-primary">{block.title}</div>
          <p className="mt-2 text-[15px] leading-relaxed text-foreground/90">
            <RichText text={block.text} />
          </p>
        </aside>
      );
  }
}

export function ArticleBody({ body }: { body: PostBlock[] }) {
  const ids = headingIds(body);
  return (
    <div className="space-y-5">
      {body.map((block, index) => renderBlock(block, index, ids[index]))}
    </div>
  );
}
