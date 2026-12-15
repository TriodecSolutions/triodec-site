import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { TopologyMesh } from "@/components/system-visuals/TopologyMesh";
import { AtmosphereLayer } from "@/components/system-visuals/AtmosphereLayer";

export function EcosystemMap() {
  return (
    <section className="relative overflow-hidden section-breathe bg-[#FCFDFF]">
      <AtmosphereLayer variant="soft" />
      <Container>
        <div className="grid gap-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="editorial-eyebrow">How a system is put together</div>
            <h2 className="display-section mt-5 text-ink-deep">
              The whole system.
              <br />
              <span className="text-gradient-brand">We cover it.</span>
            </h2>
            <p className="lede mt-8">
              An agent on top, something to coordinate it, the databases and
              services underneath, and the cloud it runs in.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-ink-deep/75">
              <li className="flex items-start gap-3">
                <span className="mt-2 size-1.5 rounded-full bg-primary" />
                We pick the pieces. You are not stuck with a bundle.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 size-1.5 rounded-full bg-primary" />
                Cloud work on AWS and Azure, for a system that is already in place.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 size-1.5 rounded-full bg-primary" />
                Logs from the agent down to the database.
              </li>
            </ul>
          </Reveal>

          <Reveal className="lg:col-span-8">
            <TopologyMesh />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
