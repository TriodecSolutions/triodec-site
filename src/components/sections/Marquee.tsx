import { motion } from "framer-motion";

type Props = {
  items: string[];
  reverse?: boolean;
  speed?: "slow" | "normal" | "fast";
};

export function Marquee({ items, reverse = false, speed = "normal" }: Props) {
  const duration = speed === "fast" ? 30 : speed === "slow" ? 60 : 45;
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <motion.div
        className="flex gap-6 py-2"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {doubled.map((label, i) => (
          <span
            key={i}
            className="shrink-0 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground/80 shadow-soft"
          >
            {label}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
