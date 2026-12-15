import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/layout/Container";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { posts } from "@/data/posts";
import { ArrowUpRight } from "lucide-react";
import { absoluteUrl, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog. Notes on old systems, security, cloud, and super intelligent | Triodec" },
      { name: "description", content: "Notes on old systems, security, cloud moves, and AI." },
      { property: "og:title", content: "Blog. Triodec" },
      { property: "og:description", content: "Notes on old systems, security, cloud moves, and the AI we have shipped." },
      { property: "og:url", content: absoluteUrl("/blog") },
    ],
    links: [canonicalLink("/blog")],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  const [featured, ...rest] = posts;
  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title={<>Notes from <span className="text-gradient-brand">the work.</span></>}
        lead="Old systems, security, cloud moves, and the AI we have shipped."
      />

      <section className="pb-12">
        <Container>
          <Link
            to="/blog/$slug"
            params={{ slug: featured.slug }}
            className="group grid overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevate md:grid-cols-2"
          >
            <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto">
              <img
                src={featured.cover}
                alt={featured.title}
                className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--ink-deep)]/65 via-transparent to-transparent" />
              <div className="absolute left-6 top-6 flex items-center gap-2">
                <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-primary shadow-soft">Featured</span>
                <span className="rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-foreground shadow-soft">{featured.category}</span>
              </div>
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12">
              <div className="flex flex-wrap gap-2">
                {featured.tags.map((t) => (
                  <span key={t} className="rounded-full border border-primary/20 bg-primary-soft px-2.5 py-0.5 text-[11px] font-medium text-primary">
                    {t}
                  </span>
                ))}
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight text-foreground md:text-3xl">
                {(() => {
                  const w = featured.title.split(" ");
                  const n = w.length >= 5 ? 2 : 1;
                  return (
                    <>
                      {w.slice(0, w.length - n).join(" ")}{" "}
                      <span className="text-gradient-brand">{w.slice(w.length - n).join(" ")}</span>
                    </>
                  );
                })()}
              </h2>
              <p className="mt-3 text-muted-foreground">{featured.excerpt}</p>
              <div className="mt-6 text-xs text-muted-foreground">
                {featured.date} · {featured.readTime}
              </div>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Read article <ArrowUpRight className="size-4" />
              </span>
            </div>
          </Link>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <StaggerItem key={p.slug}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevate"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={p.cover}
                      alt={p.title}
                      loading="lazy"
                      className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-primary shadow-soft">
                      {p.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-lg font-semibold leading-snug text-foreground">{p.title}</h3>
                    <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.excerpt}</p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {p.tags.slice(0, 3).map((t) => (
                        <span key={t} className="rounded-full border border-border px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-[11px] text-muted-foreground">
                      <div>{p.date} · {p.readTime}</div>
                      <ArrowUpRight className="size-4 text-primary opacity-0 transition group-hover:opacity-100" />
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>
    </>
  );
}
