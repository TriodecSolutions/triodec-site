import { Link } from "@tanstack/react-router";
import { Container } from "@/components/layout/Container";
import { FlowFieldLite } from "@/components/system-visuals/FlowFieldLite";
import {
  isPublished,
  legalDetails,
  legalPlaceholders,
  type LegalBlock,
  type LegalDetail,
  type LegalDocument,
  type LegalPath,
} from "@/data/legal/shared";
import { useSiteStatus } from "@/lib/use-site-status";

const linkClass = "text-primary underline underline-offset-4 hover:no-underline";

const months: Record<string, string> = {
  January: "01",
  February: "02",
  March: "03",
  April: "04",
  May: "05",
  June: "06",
  July: "07",
  August: "08",
  September: "09",
  October: "10",
  November: "11",
  December: "12",
};

function dateTimeValue(label: string) {
  const match = /^(\d{1,2}) ([A-Za-z]+) (\d{4})$/.exec(label.trim());
  const month = match ? months[match[2]] : undefined;
  if (!match || !month) return undefined;
  return `${match[3]}-${month}-${match[1].padStart(2, "0")}`;
}

function Placeholder({ children }: { children: string }) {
  return <mark className="rounded bg-amber-100 px-1.5 py-0.5 text-amber-950">[{children}]</mark>;
}

function Detail({ name }: { name: LegalDetail }) {
  const value = legalDetails[name].trim();
  if (!value) return <Placeholder>{legalPlaceholders[name]}</Placeholder>;
  if (name === "privacyEmail" || name === "securityEmail") {
    return (
      <a href={`mailto:${value}`} className={linkClass}>
        {value}
      </a>
    );
  }
  return <>{value}</>;
}

/** Links to a page of our own, or plain text while that page is not published. */
function InternalLink({ to, label }: { to: string; label: string }) {
  const { legalPaths } = useSiteStatus();
  if (!legalPaths.includes(to as LegalPath)) return <>{label}</>;
  return (
    <Link to={to} className={linkClass}>
      {label}
    </Link>
  );
}

function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*.+?\*\*|\{\w+\}|\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
        if (part.startsWith("**")) {
          return (
            <strong key={index} className="font-semibold text-foreground">
              <RichText text={part.slice(2, -2)} />
            </strong>
          );
        }
        if (part.startsWith("{")) {
          return <Detail key={index} name={part.slice(1, -1) as LegalDetail} />;
        }
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (link) {
          const [, label, href] = link;
          return href.startsWith("/") ? (
            <InternalLink key={index} to={href} label={label} />
          ) : (
            <a key={index} href={href} className={linkClass}>
              {label}
            </a>
          );
        }
        return part;
      })}
    </>
  );
}

export function LegalBlockView({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case "heading":
      return (
        <h3 id={block.id} className="scroll-mt-28 pt-4 font-display text-lg font-semibold">
          {block.text}
        </h3>
      );
    case "list":
      return (
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    case "review":
      return (
        <aside
          aria-label="Internal review note"
          className="rounded-xl border-2 border-dashed border-amber-500 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950"
        >
          <p className="text-xs font-bold uppercase tracking-wider">
            Internal review – not for publication
          </p>
          <p className="mt-2">{block.text}</p>
        </aside>
      );
    case "text":
      return (
        <p className="whitespace-pre-line leading-relaxed text-muted-foreground">
          <RichText text={block.text} />
        </p>
      );
  }
}

/** Shared layout for the Privacy, Terms and Security pages. Readable without any animation. */
export function LegalPage({ document }: { document: LegalDocument }) {
  const draft = !isPublished(document);
  return (
    <div className={draft ? "border-x-8 border-amber-400" : undefined}>
      <section className="relative overflow-hidden pt-32 md:pt-40">
        <div aria-hidden className="absolute inset-0 -z-10">
          <FlowFieldLite />
        </div>
        <Container className="pb-12 md:pb-16">
          {draft ? (
            <div
              role="note"
              className="mb-10 rounded-xl border-2 border-amber-600 bg-amber-200 p-5 text-amber-950"
            >
              <p className="text-lg font-bold">DRAFT – NOT APPROVED FOR PUBLICATION</p>
              <p className="mt-1 text-sm leading-relaxed">
                Visible in local development only. Highlighted details and amber notes still need to
                be settled.
              </p>
            </div>
          ) : null}
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-6xl">
              {document.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {document.intro}
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              Effective and last updated:{" "}
              {document.lastUpdated.trim() ? (
                <time dateTime={dateTimeValue(document.lastUpdated)}>{document.lastUpdated}</time>
              ) : (
                <Placeholder>Date approved for publication</Placeholder>
              )}
            </p>
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <div className="max-w-2xl">
            <div className="space-y-12">
              {document.sections.map((section, index) => (
                <section key={section.title}>
                  <h2
                    id={section.id}
                    className="scroll-mt-28 font-display text-2xl font-semibold tracking-tight"
                  >
                    {index + 1}. {section.title}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {section.blocks.map((block, blockIndex) => (
                      <LegalBlockView key={blockIndex} block={block} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
