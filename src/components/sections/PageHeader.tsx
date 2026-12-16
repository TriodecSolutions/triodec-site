import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { FlowFieldLite } from "@/components/system-visuals/FlowFieldLite";

type Props = {
  eyebrow?: string;
  tags?: string[];
  title: React.ReactNode;
  /** Extra classes for the H1. Defaults stay as they are on other pages. */
  titleClassName?: string;
  lead?: React.ReactNode;
  children?: React.ReactNode;
};

export function PageHeader({ eyebrow, tags, title, titleClassName, lead, children }: Props) {
  return (
    <section className="relative overflow-hidden pt-32 md:pt-40">
      <div aria-hidden className="absolute inset-0 -z-10">
        <FlowFieldLite />
      </div>
      <Container className="pb-20 md:pb-28">
        <Reveal className="max-w-3xl">
          {(eyebrow || tags?.length) && (
            <div className="mb-5 flex flex-wrap items-center gap-2">
              {eyebrow && (
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary backdrop-blur-sm">
                  <span className="size-1.5 rounded-full bg-primary" />
                  {eyebrow}
                </div>
              )}
              {tags?.map((tag) => (
                <div
                  key={tag}
                  className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary backdrop-blur-sm"
                >
                  <span className="size-1.5 rounded-full bg-primary" />
                  {tag}
                </div>
              ))}
            </div>
          )}
          <h1
            className={
              titleClassName
                ? `font-display text-4xl font-semibold leading-[1.02] tracking-tight ${titleClassName}`
                : "font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-6xl"
            }
          >
            {title}
          </h1>
          {lead && (
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {lead}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </Reveal>
      </Container>
    </section>
  );
}
