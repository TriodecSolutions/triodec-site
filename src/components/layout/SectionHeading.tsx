import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, lead, align = "left", className }: Props) {
  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "editorial-eyebrow mb-5 inline-flex items-center gap-2",
            align === "center" && "justify-center",
          )}
        >
          <span className="size-1.5 rounded-full bg-primary" />
          {eyebrow}
        </div>
      )}
      <h2 className="display-section text-ink-deep">
        {title}
      </h2>
      {lead && (
        <p className="lede mt-7">
          {lead}
        </p>
      )}
    </Reveal>
  );
}
