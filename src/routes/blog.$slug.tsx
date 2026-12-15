import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABanner } from "@/components/sections/CTABanner";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { posts, type PostBlock } from "@/data/posts";
import { absoluteUrl, articleJsonLd, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    const path = post ? `/blog/${post.slug}` : "/blog";
    return {
      meta: [
        { title: `${post?.title ?? "Article"}. Triodec` },
        { name: "description", content: post?.excerpt ?? "" },
        { property: "og:title", content: post?.title ?? "" },
        { property: "og:description", content: post?.excerpt ?? "" },
        { property: "og:type", content: "article" },
        { property: "og:url", content: absoluteUrl(path) },
        { property: "og:image", content: post?.cover ?? "" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: post?.cover ?? "" },
        {
          "script:ld+json": articleJsonLd({
            title: post?.title ?? "",
            description: post?.excerpt ?? "",
            url: absoluteUrl(path),
            image: post?.cover,
            datePublished: post?.date,
          }),
        },
      ],
      links: [canonicalLink(path)],
    };
  },
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center text-center">
      <div>
        <div className="font-display text-5xl font-semibold">Article not found</div>
        <Link to="/blog" className="mt-6 inline-block text-primary hover:underline">
          ← Back to blog
        </Link>
      </div>
    </div>
  ),
  component: BlogDetail,
});

function renderBlock(block: PostBlock, i: number) {
  switch (block.type) {
    case "h2":
      return (
        <h2 key={i} className="mt-12 font-display text-2xl font-semibold tracking-tight text-ink-deep md:text-3xl">
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 key={i} className="mt-10 font-display text-xl font-semibold tracking-tight text-ink-deep md:text-2xl">
          {block.text}
        </h3>
      );
    case "p":
      return (
        <p key={i} className="text-base leading-[1.75] text-foreground/85 md:text-[17px]">
          {block.text}
        </p>
      );
    case "ul":
      return (
        <ul key={i} className="space-y-2.5 pl-1">
          {block.items.map((it, j) => (
            <li key={j} className="relative pl-6 text-[15px] leading-relaxed text-foreground/85 md:text-base">
              <span className="absolute left-0 top-[0.65em] size-1.5 rounded-full bg-primary" />
              {it}
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol key={i} className="space-y-3 pl-1 counter-reset-list">
          {block.items.map((it, j) => (
            <li key={j} className="relative pl-9 text-[15px] leading-relaxed text-foreground/85 md:text-base">
              <span className="absolute left-0 top-0 grid size-6 place-items-center rounded-full bg-primary/10 text-[11px] font-semibold text-primary">
                {j + 1}
              </span>
              {it}
            </li>
          ))}
        </ol>
      );
    case "quote":
      return (
        <blockquote
          key={i}
          className="my-2 border-l-2 border-primary/60 bg-primary/[0.04] py-3 pl-5 pr-4 font-display text-lg italic leading-relaxed text-ink-deep md:text-xl"
        >
          “{block.text}”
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
          key={i}
          className="my-2 rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/[0.06] to-primary/[0.02] p-6 shadow-[0_18px_40px_-28px_rgba(4,102,200,0.4)]"
        >
          <div className="caption-mono text-primary">{block.title}</div>
          <p className="mt-2 text-[15px] leading-relaxed text-foreground/90">{block.text}</p>
        </aside>
      );
  }
}

function splitGradientTitle(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length <= 2) return { prefix: "", accent: title };
  const accentCount = words.length >= 5 ? 2 : 1;
  return {
    prefix: words.slice(0, words.length - accentCount).join(" "),
    accent: words.slice(words.length - accentCount).join(" "),
  };
}

function BlogDetail() {
  const { post } = Route.useLoaderData();
  const { prefix, accent } = splitGradientTitle(post.title);
  return (
    <>
      <PageHeader
        eyebrow={post.category}
        title={
          <>
            {prefix && <>{prefix} </>}
            <span className="text-gradient-brand">{accent}</span>
          </>
        }
        lead={post.excerpt}
      >
        <div className="text-xs text-muted-foreground">
          {post.date} · {post.readTime}
        </div>
      </PageHeader>

      <section className="pb-24">
        <Container>
          <Reveal className="mx-auto max-w-2xl">
            <div className="relative mb-12 aspect-[16/9] overflow-hidden rounded-3xl border border-border shadow-soft">
              <img src={post.cover} alt={post.title} className="absolute inset-0 size-full object-cover" />
            </div>
            <div className="space-y-5">
              {post.body.map((b: PostBlock, i: number) => renderBlock(b, i))}
            </div>
            <div className="mt-14 flex flex-wrap gap-2 border-t border-border pt-8">
              {post.tags.map((t: string) => (
                <span key={t} className="rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-xs font-medium text-primary">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-10">
              <Link to="/blog" className="text-sm font-medium text-primary hover:underline">
                ← Back to all articles
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}
