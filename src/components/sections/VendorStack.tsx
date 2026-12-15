import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { NodeGraph } from "./NodeGraph";
import { Reveal } from "@/components/motion/Reveal";

export function VendorStack() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Tools"
              title={<>Tools we <span className="text-gradient-brand">work with.</span></>}
              lead="We don't resell these. We pick the one that fits the job."
              align="left"
            />
            <Reveal className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {[
                "OpenAI", "Anthropic",
                "Pinecone", "LangChain",
                "AWS", "Azure",
                "React", "Node.js", "PostgreSQL",
                "Docker", "Kubernetes", "Ruby on Rails",
              ].map((v) => (
                <div
                  key={v}
                  className="group flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground/80 shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:text-foreground hover:shadow-elevate"
                >
                  <span className="size-1.5 rounded-full bg-primary/40 transition group-hover:bg-primary" />
                  {v}
                </div>
              ))}
            </Reveal>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              We pick the one that fits the job.
            </p>
          </div>
          <div className="lg:col-span-7">
            <Reveal>
              <NodeGraph />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
