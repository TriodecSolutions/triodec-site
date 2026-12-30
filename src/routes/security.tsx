import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/sections/LegalPage";
import { loadLegalDocument } from "@/lib/legal-access";
import { legalHead } from "@/lib/legal-head";

export const Route = createFileRoute("/security")({
  loader: () => loadLegalDocument("/security"),
  head: ({ loaderData }) => legalHead(loaderData),
  component: SecurityPage,
});

function SecurityPage() {
  return <LegalPage document={Route.useLoaderData()} />;
}
