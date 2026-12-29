import { LegalBlockView } from "@/components/sections/LegalPage";
import { isPublished, type LegalContent } from "@/data/legal/shared";

/** The full data notice for the Contact form. Drafts reach this component in development only. */
export function ContactDataNotice({ notice }: { notice: LegalContent }) {
  const draft = !isPublished(notice);
  return (
    <details
      className={`rounded-xl border p-4 text-sm ${draft ? "border-2 border-amber-500" : "border-border"}`}
    >
      <summary className="cursor-pointer font-semibold text-foreground">
        How we use the information in this form
        {draft ? (
          <span className="ml-2 rounded bg-amber-200 px-1.5 py-0.5 text-xs text-amber-950">
            DRAFT – NOT APPROVED
          </span>
        ) : null}
      </summary>
      <div className="mt-4 space-y-3">
        {notice.sections.flatMap((section) =>
          section.blocks.map((block, index) => (
            <LegalBlockView key={`${section.title}-${index}`} block={block} />
          )),
        )}
        {draft ? null : <p className="text-muted-foreground">Last updated: {notice.lastUpdated}</p>}
      </div>
    </details>
  );
}
