import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  variant?: "ambient" | "soft" | "dense" | "cinematic";
};

/**
 * Drop-in environmental lighting wrapper. Place at the top of any section
 * inside a `relative` parent. Renders large blurred radial blue light fields
 * positioned asymmetrically. Uses `backgroundImage` longhand (not `background`
 * shorthand) so SSR + CSR style serialization matches and hydration is clean.
 */
export function AtmosphereLayer({ className, variant = "ambient" }: Props) {
  const intensity =
    variant === "cinematic" ? [0.28, 0.22, 0.14, 0.18]
    : variant === "dense" ? [0.22, 0.18, 0.08, 0]
    : variant === "soft" ? [0.10, 0.08, 0.05, 0]
    : [0.16, 0.12, 0.06, 0];

  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      <div
        className="absolute animate-drift-slow"
        style={{
          top: "-14%",
          left: "-12%",
          width: "60%",
          height: "75%",
          backgroundImage: `radial-gradient(circle at 30% 30%, rgba(103,183,247,${intensity[0]}), transparent 55%)`,
          filter: "blur(50px)",
        }}
      />
      <div
        className="absolute animate-drift"
        style={{
          bottom: "-18%",
          right: "-10%",
          width: "55%",
          height: "70%",
          backgroundImage: `radial-gradient(circle at 60% 60%, rgba(35,142,232,${intensity[1]}), transparent 50%)`,
          filter: "blur(70px)",
        }}
      />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-drift-slow"
        style={{
          width: "65%",
          height: "65%",
          backgroundImage: `radial-gradient(circle, rgba(124,196,255,${intensity[2]}), transparent 60%)`,
          filter: "blur(60px)",
        }}
      />
      {intensity[3] > 0 && (
        <div
          className="absolute top-1/3 left-1/4"
          style={{
            width: "40%",
            height: "40%",
            backgroundImage: `radial-gradient(circle, rgba(4,102,200,${intensity[3]}), transparent 60%)`,
            filter: "blur(80px)",
          }}
        />
      )}
    </div>
  );
}
