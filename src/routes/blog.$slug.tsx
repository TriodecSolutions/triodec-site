import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABanner } from "@/components/sections/CTABanner";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { ArticleBody, TableOfContents } from "@/components/blog/ArticleBody";
import { posts, type Post } from "@/data/posts";
import { absoluteUrl, articleJsonLd, breadcrumbJsonLd, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    const path = post ? `/blog/${post.slug}` : "/blog";
    const socialTitle = post?.seoTitle ?? post?.title ?? "";
    const documentTitle = post?.seoTitle
      ? `${post.seoTitle} | Triodec`
      : `${post?.title ?? "Article"}. Triodec`;
    const description = post?.seoDescription ?? post?.excerpt ?? "";
    const imageAlt = post?.coverAlt ?? post?.title ?? "";
    return {
      meta: [
        { title: documentTitle },
        { name: "description", content: description },
        { property: "og:title", content: socialTitle },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: absoluteUrl(path) },
        { property: "og:image", content: post?.cover ?? "" },
        { property: "og:image:alt", content: imageAlt },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: socialTitle },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: post?.cover ?? "" },
        { name: "twitter:image:alt", content: imageAlt },
        {
          "script:ld+json": articleJsonLd({
            title: post?.title ?? "",
            description,
            url: absoluteUrl(path),
            image: post?.cover,
            datePublished: post?.date,
            section: post?.category,
            type: "BlogPosting",
          }),
        },
        {
          "script:ld+json": breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post?.title ?? "Article", path },
          ]),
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

function publishedDateTime(date: string) {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return parsed.toISOString().slice(0, 10);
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

function relatedPosts(post: Post) {
  if (post.related?.length) {
    return post.related
      .map((slug) => posts.find((candidate) => candidate.slug === slug))
      .filter((candidate): candidate is Post => Boolean(candidate))
      .slice(0, 3);
  }
  const scored = posts
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => ({
      candidate,
      score:
        (candidate.category === post.category ? 2 : 0) +
        candidate.tags.filter((tag) => post.tags.includes(tag)).length,
    }))
    .sort((left, right) => right.score - left.score);
  return scored.slice(0, 3).map((entry) => entry.candidate);
}

function BlogDetail() {
  const { post } = Route.useLoaderData();
  const { prefix, accent } = splitGradientTitle(post.title);
  const dateTime = publishedDateTime(post.date);
  const related = relatedPosts(post);
  return (
    <>
      <article>
        <PageHeader
          eyebrow={post.category}
          titleClassName="md:text-5xl md:leading-[1.08]"
          title={
            <>
              {prefix && <>{prefix} </>}
              <span className="text-gradient-brand">{accent}</span>
            </>
          }
          lead={post.excerpt}
        >
          <Breadcrumbs items={[{ label: "Blog", to: "/blog" }, { label: post.title }]} />
          <div className="text-xs text-muted-foreground">
            {dateTime ? <time dateTime={dateTime}>{post.date}</time> : post.date}
            {" · "}
            {post.readTime}
          </div>
        </PageHeader>

        <section className="pb-24">
          <Container>
            <Reveal className="mx-auto max-w-2xl">
              <div className="relative mb-12 aspect-[16/9] overflow-hidden rounded-3xl border border-border shadow-soft">
                <img
                  src={post.cover}
                  alt={post.coverAlt ?? post.title}
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
              <TableOfContents body={post.body} />
              <ArticleBody body={post.body} />
              <div className="mt-14 flex flex-wrap gap-2 border-t border-border pt-8">
                {post.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-xs font-medium text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>

            {related.length > 0 && (
              <div className="mx-auto mt-16 max-w-5xl border-t border-border pt-12">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-deep">
                  Related articles
                </h2>
                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      to="/blog/$slug"
                      params={{ slug: item.slug }}
                      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevate"
                    >
                      <div className="relative aspect-[16/9] overflow-hidden">
                        <img
                          src={item.cover}
                          alt={item.coverAlt ?? item.title}
                          loading="lazy"
                          className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                          {item.category}
                        </div>
                        <h3 className="mt-2 font-display text-base font-semibold leading-snug text-foreground">
                          {item.title}
                        </h3>
                        <div className="mt-3 text-[11px] text-muted-foreground">
                          {item.date} · {item.readTime}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="mx-auto mt-10 max-w-2xl">
              <Link to="/blog" className="text-sm font-medium text-primary hover:underline">
                ← Back to all articles
              </Link>
            </div>
          </Container>
        </section>
      </article>

      <CTABanner />
    </>
  );
}
