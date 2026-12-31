import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { AIRequestTrace } from "./AIRequestTrace";
import { Reveal } from "@/components/motion/Reveal";

const tools = [
  "OpenAI",
  "Anthropic",
  "Pinecone",
  "LangChain",
  "Azure AI Search",
  "Google Document AI",
  "Temporal",
  "n8n",
  "AWS",
  "Azure",
  "Google Cloud",
  "pgvector",
];

export function VendorStack() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <SectionHeading
          className="max-w-4xl"
          eyebrow="Examples"
          title={
            <>
              See how AI could help <span className="text-gradient-brand">with a real task.</span>
            </>
          }
          lead="A repeated question, a task that waits on someone, a document that needs checking, a long ticket. Choose an example to see what AI can take on, and where a person still decides."
        />
        <Reveal className="mt-12">
          <AIRequestTrace />
        </Reveal>
        <Reveal className="mt-8">
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            We choose tools to suit the project, rather than reselling a particular platform. The list below is not used on every piece of work.
          </p>
          <div className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Tools we may consider
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-foreground/80"
              >
                {tool}
              </span>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
