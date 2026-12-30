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
              eyebrow="Technology"
              title={<>The technology depends <span className="text-gradient-brand">on the problem.</span></>}
              lead={
                <>
                  <span className="block">
                    We work with different AI models, frameworks, cloud platforms and development tools. The right choice depends on your requirements, existing systems, data, budget and how the solution will be used.
                  </span>
                  <span className="mt-4 block">
                    We don't recommend a technology just because it's popular. We choose an approach that fits the work.
                  </span>
                </>
              }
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
