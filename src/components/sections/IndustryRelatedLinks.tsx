import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { IndustryRelatedLink } from "@/data/industries";

const pill =
  "rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground/80 transition hover:border-primary/40 hover:text-primary";

export function IndustryRelatedLinks({
  lead,
  links,
  className = "mt-16 border-t border-border pt-10",
}: {
  lead: string;
  links: IndustryRelatedLink[];
  className?: string;
}) {
  return (
    <nav aria-label="Related pages" className={className}>
      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
        Related pages
      </div>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{lead}</p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        {links.map((link) => (
          <Link
            key={`${link.to}-${link.slug}`}
            to={link.to}
            params={{ slug: link.slug }}
            className={pill}
          >
            {link.label}
          </Link>
        ))}
        <Link
          to="/contact"
          className="ml-1 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          Contact us <ArrowRight className="size-4" />
        </Link>
      </div>
    </nav>
  );
}
