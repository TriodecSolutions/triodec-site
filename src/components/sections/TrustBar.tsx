import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

const stack = [
  "AWS", "Azure", "OpenAI", "Anthropic",
  "Docker", "Kubernetes", "React", "Next.js", "Node.js", "Python",
  "PostgreSQL", "Ruby on Rails",
];

export function TrustBar() {
  // duplicate for seamless marquee
  const row = [...stack, ...stack];
  return (
    <section className="relative overflow-hidden border-y border-[color:var(--border)] bg-[#FCFDFF] py-14">
      <Container>
        <Reveal className="caption-mono mb-8 text-center">
          Tools we work with
        </Reveal>
      </Container>
      <div
        className="relative"
        style={{
          maskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
        }}
      >
        <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap pr-10">
          {row.map((label, i) => (
            <span key={i} className="inline-flex items-center gap-10">
              <span className="font-display text-[17px] font-medium tracking-[-0.01em] text-ink-deep/55 transition hover:text-primary">
                {label}
              </span>
              <span aria-hidden className="size-1 rounded-full bg-ink-deep/20" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
