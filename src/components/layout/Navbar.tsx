import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { Container } from "./Container";
import { site } from "@/data/site";
import { aiServices } from "@/data/ai";
import { solutions } from "@/data/solutions";
import { industries } from "@/data/industries";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import logoUrl from "@/assets/brand/logo-navy.png";
import logoWhiteUrl from "@/assets/brand/logo-white.png";

function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="inline-flex items-center" aria-label={site.name}>
      <img
        src={light ? logoWhiteUrl : logoUrl}
        alt={site.name}
        className="h-8 w-auto md:h-9"
        loading="eager"
        decoding="async"
      />
    </Link>
  );
}

type MegaItem = {
  label: string;
  to: string;
  params?: Record<string, string>;
  desc: string;
};

const aiMega: MegaItem[] = aiServices.map((s) => ({
  label: s.title.replace(/super intelligent/gi, "AI"),
  to: "/ai/$slug",
  params: { slug: s.slug },
  desc: s.short.slice(0, 90),
}));

const solutionsMega: MegaItem[] = solutions.map((s) => ({
  label: s.title,
  to: "/solutions/$slug",
  params: { slug: s.slug },
  desc: s.short.slice(0, 90),
}));

const industriesMega: MegaItem[] = industries.map((i) => ({
  label: i.title,
  to: "/industries/$slug",
  params: { slug: i.slug },
  desc: i.short.slice(0, 90),
}));

const flatNav = [
  { label: "Case Studies", to: "/case-studies" },
  { label: "About", to: "/about" },
  { label: "Blog", to: "/blog" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setHover(null);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/70 backdrop-blur-2xl saturate-150"
          : "bg-white/40 backdrop-blur-xl saturate-150",
      )}
      style={
        scrolled
          ? { boxShadow: "0 24px 70px -32px rgba(17,50,91,0.20)", borderBottom: "1px solid rgba(17,50,91,0.06)" }
          : { borderBottom: "1px solid rgba(17,50,91,0.04)" }
      }
      onMouseLeave={() => setHover(null)}
    >
      <Container className="flex h-16 items-center justify-between md:h-[88px]">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex">
          <MegaTrigger label="AI" hovered={hover === "ai"} onHover={() => setHover("ai")} to="/ai" />
          <MegaTrigger label="Solutions" hovered={hover === "solutions"} onHover={() => setHover("solutions")} to="/solutions" />
          <MegaTrigger label="Industries" hovered={hover === "industries"} onHover={() => setHover("industries")} to="/industries" />
          {flatNav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeProps={{ className: "text-foreground" }}
              inactiveProps={{ className: "text-muted-foreground" }}
              activeOptions={{ exact: false }}
              onMouseEnter={() => setHover(null)}
              className="rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link to="/contact" className="cta-pill text-sm" style={{ padding: "0.6rem 1.15rem" }}>
            Schedule consultation <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="grid size-10 place-items-center rounded-md border border-border bg-background md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      {/* Mega menu panels */}
      <div
        className={cn(
          "absolute inset-x-0 top-full hidden md:block transition-all duration-200",
          hover ? "pointer-events-auto opacity-100 translate-y-0" : "pointer-events-none opacity-0 -translate-y-1",
        )}
      >
        <div className="border-t border-border/70 bg-background/95 backdrop-blur-xl shadow-elevate">
          <Container className="py-8">
            {hover === "ai" && <MegaPanel title="AI services" subtitle="Production AI engineered for your business." items={aiMega} />}
            {hover === "solutions" && <MegaPanel title="Solutions" subtitle="The IT backbone behind every AI deployment." items={solutionsMega} />}
            {hover === "industries" && <MegaPanel title="Industries" subtitle="Six sectors. Software for work that already runs." items={industriesMega} />}
          </Container>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden">
          <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-border bg-background">
            <Container className="flex flex-col gap-1 py-4">
              <MobileGroup label="AI" items={aiMega} />
              <MobileGroup label="Solutions" items={solutionsMega} />
              <MobileGroup label="Industries" items={industriesMega} />
              {flatNav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="rounded-lg px-3 py-3 text-base font-medium text-foreground hover:bg-surface"
                >
                  {item.label}
                </Link>
              ))}
              <Button asChild className="mt-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                <Link to="/contact">Schedule Consultation</Link>
              </Button>
            </Container>
          </div>
        </div>
      )}
    </header>
  );
}

function MegaTrigger({
  label,
  to,
  hovered,
  onHover,
}: {
  label: string;
  to: string;
  hovered: boolean;
  onHover: () => void;
}) {
  return (
    <div onMouseEnter={onHover}>
      <Link
        to={to}
        activeProps={{ className: "text-foreground" }}
        inactiveProps={{ className: "text-muted-foreground" }}
        activeOptions={{ exact: false }}
        className={cn(
          "inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-foreground",
          hovered && "text-foreground",
        )}
      >
        {label}
        <ChevronDown className={cn("size-3.5 transition-transform", hovered && "rotate-180")} />
      </Link>
    </div>
  );
}

function MegaPanel({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle: string;
  items: MegaItem[];
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-3">
        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{title}</div>
        <p className="mt-3 text-sm text-muted-foreground">{subtitle}</p>
      </div>
      <div className="grid gap-2 lg:col-span-9 lg:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.label}
            to={item.to}
            params={item.params}
            className="group rounded-xl border border-transparent p-4 transition-colors hover:border-border hover:bg-surface"
          >
            <div className="flex items-center justify-between">
              <div className="font-display text-sm font-semibold text-foreground">{item.label}</div>
              <ArrowRight className="size-3.5 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
            </div>
            <div className="mt-1 text-xs leading-snug text-muted-foreground">{item.desc}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function MobileGroup({ label, items }: { label: string; items: MegaItem[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-lg">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-3 py-3 text-base font-medium text-foreground hover:bg-surface"
      >
        {label}
        <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="ml-2 border-l border-border pl-3">
          {items.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              params={item.params}
              className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
