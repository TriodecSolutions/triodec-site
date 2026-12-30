import { Link } from "@tanstack/react-router";
import { Container } from "./Container";
import { site } from "@/data/site";
import { aiServices } from "@/data/ai";
import { solutions } from "@/data/solutions";
import { industries } from "@/data/industries";
import { ArrowUpRight, Linkedin } from "lucide-react";
import logoUrl from "@/assets/brand/logo-navy.png";
import { AtmosphereLayer } from "@/components/system-visuals/AtmosphereLayer";
import { motion } from "framer-motion";
import { useSiteStatus } from "@/lib/use-site-status";

/** The footer uses "AI" as the public term. Service pages keep their own titles. */
function aiLabel(title: string) {
  return title.replace(/super intelligent/i, "AI");
}

const legalLinks = [
  { to: "/privacy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
  { to: "/security", label: "Security" },
] as const;

export function Footer() {
  const { legalPaths } = useSiteStatus();
  return (
    <footer className="relative overflow-hidden border-t border-[color:var(--border)] bg-[#FCFDFF] text-ink-deep">
      <AtmosphereLayer variant="cinematic" />
      <Container className="relative pt-24 lg:pt-32">
        {/* What happens next — tactile sequence, not another CTA */}
        <div className="border-b border-[color:var(--border)] pb-24">
          <div className="flex items-end justify-between gap-8">
            <div>
              <div className="editorial-eyebrow">After you write in</div>
              <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.02em] text-ink-deep md:text-3xl">
                What you get back.
              </h3>
            </div>
            <a
              href={`mailto:${site.email}`}
              className="hidden text-sm font-medium text-primary underline-offset-[6px] hover:underline md:inline-flex"
            >
              {site.email}
            </a>
          </div>

          <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--border)] md:grid-cols-3">
            {[
              {
                k: "01",
                t: "Within one business day",
                d: "A team member replies. A few questions about the work, not a stack of meeting invites.",
              },
              {
                k: "02",
                t: "A 30-minute call",
                d: "How it works today, what's stuck, and what you've already tried.",
              },
              {
                k: "03",
                t: "A short note back",
                d: "A couple of options, the tradeoffs, and what we'd do first. You can keep it either way.",
              },
            ].map((s, i) => (
              <motion.li
                key={s.k}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative bg-white p-7 transition-colors duration-500 hover:bg-[#FAFCFF]"
              >
                {/* top accent line — slides in on hover */}
                <span className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-primary via-primary/60 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-3xl font-semibold tracking-[-0.04em] text-primary transition-transform duration-500 group-hover:-translate-y-0.5">
                    {s.k}
                  </span>
                  <span className="caption-mono text-ink-deep/45">step</span>
                </div>
                <div className="mt-5 flex items-center gap-2 font-display text-base font-semibold text-ink-deep">
                  {s.t}
                  <ArrowUpRight className="size-4 -translate-x-1 opacity-0 text-primary transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-deep/65">{s.d}</p>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="group inline-flex items-center" aria-label={site.name}>
              <img
                src={logoUrl}
                alt={site.name}
                className="h-12 w-auto transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:scale-[1.02]"
              />
            </Link>
            <p className="mt-7 max-w-md text-sm leading-relaxed text-ink-deep/65">
              {site.description}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-6 inline-flex text-sm font-medium text-ink-deep transition-colors duration-300 hover:text-primary"
            >
              {site.email}
            </a>

            <div className="mt-8 flex flex-wrap gap-2.5">
              <SocialLink href={site.social.linkedin} label="Follow on LinkedIn">
                <Linkedin className="size-4 transition-transform duration-300 group-hover/li:scale-110" />
                LinkedIn
              </SocialLink>
              <SocialLink
                href="https://clutch.co/profile/triodec-solutions"
                label="Reviews on Clutch"
              >
                <span className="font-display text-[15px] font-bold leading-none tracking-tight transition-transform duration-300 group-hover/li:scale-110">
                  c<span className="text-primary">·</span>
                </span>
                Clutch
              </SocialLink>
              <SocialLink href="https://glassdoor.com" label="Glassdoor reviews">
                <span className="font-display text-[15px] font-bold leading-none tracking-tight transition-transform duration-300 group-hover/li:scale-110">
                  gd
                </span>
                Glassdoor
              </SocialLink>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-12 lg:col-span-8 lg:grid-cols-4">
            <FooterCol
              title="AI"
              items={aiServices
                .slice(0, 6)
                .map((s) => ({ label: s.title, to: "/ai/$slug", slug: s.slug }))}
            />
            <FooterCol
              title="Engineering"
              items={solutions
                .slice(0, 6)
                .map((s) => ({ label: s.title, to: "/solutions/$slug", slug: s.slug }))}
            />
            <FooterCol
              title="Industries"
              items={industries
                .slice(0, 6)
                .map((i) => ({ label: i.title, to: "/industries/$slug", slug: i.slug }))}
            />
            <div>
              <div className="caption-mono mb-6 text-ink-deep/55">Company</div>
              <ul className="space-y-3 text-sm text-ink-deep/70">
                {[
                  { to: "/about", label: "About" },
                  { to: "/case-studies", label: "Case Studies" },
                  { to: "/blog", label: "Blog" },
                  { to: "/contact", label: "Contact" },
                ].map((c) => (
                  <li key={c.to}>
                    <Link to={c.to} className="footer-link">
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="hairline mt-24" />
        <div className="flex flex-col items-start justify-between gap-4 py-10 text-xs text-ink-deep/70 sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </div>
          <div className="flex gap-6">
            {legalLinks
              .filter((link) => legalPaths.includes(link.to))
              .map((link) => (
                <Link key={link.to} to={link.to} className="footer-link">
                  {link.label}
                </Link>
              ))}
            <a href="/llms.txt" className="footer-link">
              llms.txt
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({
  title,
  items,
}: {
  title: string;
  items: { label: string; to: string; slug: string }[];
}) {
  return (
    <div>
      <div className="caption-mono mb-6 text-ink-deep/55">{title}</div>
      <ul className="space-y-3 text-sm text-ink-deep/70">
        {items.map((item) => (
          <li key={item.slug}>
            <Link to={item.to} params={{ slug: item.slug }} className="footer-link">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group/li inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-white px-4 py-2 text-xs font-medium text-ink-deep/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary hover:shadow-[0_10px_24px_-12px_rgba(4,102,200,0.35)]"
    >
      {children}
    </a>
  );
}
