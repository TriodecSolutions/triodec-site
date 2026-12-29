import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/sections/LegalPage";
import { loadLegalDocument } from "@/lib/legal-access";
import { legalHead } from "@/lib/legal-head";

export const Route = createFileRoute("/privacy")({
  loader: () => loadLegalDocument("/privacy"),
  head: ({ loaderData }) => legalHead(loaderData),
  component: PrivacyPage,
});

function PrivacyPage() {
  return <LegalPage document={Route.useLoaderData()} />;
}
