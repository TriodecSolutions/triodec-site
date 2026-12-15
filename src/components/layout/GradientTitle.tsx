import * as React from "react";

/**
 * Renders an H1/H2 title with a plain prefix and a gradient accent suffix.
 * Pass to <PageHeader title={...}/> or <SectionHeading title={...}/>.
 */
export function GradientTitle({
  prefix,
  accent,
}: {
  prefix?: string;
  accent: string;
}) {
  if (!prefix) {
    return <span className="text-gradient-brand">{accent}</span>;
  }
  return (
    <>
      {prefix} <span className="text-gradient-brand">{accent}</span>
    </>
  );
}
