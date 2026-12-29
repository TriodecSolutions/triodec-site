import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/sections/LegalPage";
import { loadLegalDocument } from "@/lib/legal-access";
import { legalHead } from "@/lib/legal-head";

export const Route = createFileRoute("/terms")({
  loader: () => loadLegalDocument("/terms"),
  head: ({ loaderData }) => legalHead(loaderData),
  component: TermsPage,
});

function TermsPage() {
  return <LegalPage document={Route.useLoaderData()} />;
}
