import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Marquee } from "./Marquee";

const row1 = [
  "Healthcare",
  "Manufacturing",
  "Banking & Insurance",
  "Logistics",
  "Consulting",
  "Non-Profit",
  "Retail",
  "Education",
];
const row2 = [
  "EHR Integrations",
  "OT/IT Convergence",
  "Fraud Detection",
  "Fleet Telematics",
  "Knowledge AI",
  "Donor CRM",
  "POS Modernisation",
  "Learning Platforms",
];

export function IndustriesMarquee() {
  return (
    <section className="bg-surface py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Where we work"
          title="Domain expertise across complex industries."
          lead="Reusable playbooks for the regulatory, operational and integration realities of the sectors we serve."
        />
      </Container>
      <div className="mt-12 space-y-4">
        <Marquee items={row1} />
        <Marquee items={row2} reverse />
      </div>
    </section>
  );
}
