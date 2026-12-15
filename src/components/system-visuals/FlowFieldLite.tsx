import { motion, useReducedMotion } from "framer-motion";

/**
 * FlowFieldLite — calmer atmosphere for inner-page headers.
 *
 * Same visual DNA as the home FlowField (soft blooms, faded blueprint grid,
 * slow drifting arcs, hairline orbits) but quieter: no center orb, no
 * breathing rings, no pointer parallax, and shorter vertical extent so it
 * sits cleanly under the navbar without competing with page content.
 */
export function FlowFieldLite() {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Atmospheric blooms */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-[-10%] size-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,196,255,0.16),rgba(4,102,200,0.05)_45%,transparent_72%)] blur-2xl" />
        <div className="absolute left-[10%] top-[55%] size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(4,102,200,0.09),transparent_70%)] blur-3xl" />
        <div className="absolute right-[8%] top-[20%] size-[520px] translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,196,255,0.12),transparent_70%)] blur-3xl" />
      </div>

      {/* Faded blueprint grid */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(4,102,200,0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(4,102,200,0.55) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          WebkitMaskImage:
            "radial-gradient(ellipse 65% 60% at 50% 30%, black 20%, transparent 80%)",
          maskImage:
            "radial-gradient(ellipse 65% 60% at 50% 30%, black 20%, transparent 80%)",
        }}
      />

      {/* Drifting flow arcs */}
      <motion.svg
        viewBox="0 0 1500 600"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="ffl-arc" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#0466C8" stopOpacity="0" />
            <stop offset="50%" stopColor="#0466C8" stopOpacity="0.20" />
            <stop offset="100%" stopColor="#0466C8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ffl-arc-soft" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#7CC4FF" stopOpacity="0" />
            <stop offset="50%" stopColor="#7CC4FF" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#7CC4FF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <motion.path
          d="M -100 360 C 300 240, 700 480, 1100 320 S 1700 260, 1700 320"
          fill="none"
          stroke="url(#ffl-arc)"
          strokeWidth="1"
          animate={reduce ? {} : { y: [0, -8, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M -100 440 C 380 320, 720 540, 1100 380 S 1700 320, 1700 400"
          fill="none"
          stroke="url(#ffl-arc-soft)"
          strokeWidth="0.9"
          animate={reduce ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut", delay: 1.4 }}
        />
        <motion.path
          d="M -100 260 C 260 180, 740 380, 1120 240 S 1700 200, 1700 240"
          fill="none"
          stroke="url(#ffl-arc)"
          strokeWidth="0.7"
          opacity="0.55"
          animate={reduce ? {} : { y: [0, -4, 0] }}
          transition={{ duration: 32, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        />
      </motion.svg>

      {/* Hairline orbit, off-canvas right — distant brand signature */}
      <motion.svg
        viewBox="0 0 1500 600"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-70"
      >
        <motion.ellipse
          cx="1280"
          cy="220"
          rx="320"
          ry="200"
          fill="none"
          stroke="#0466C8"
          strokeOpacity="0.13"
          strokeWidth="1"
          animate={reduce ? {} : { rotate: 360 }}
          transition={{ duration: 160, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "1280px 220px" }}
        />
        <motion.ellipse
          cx="1280"
          cy="220"
          rx="220"
          ry="140"
          fill="none"
          stroke="#0466C8"
          strokeOpacity="0.10"
          strokeWidth="1"
          strokeDasharray="2 8"
          animate={reduce ? {} : { rotate: -360 }}
          transition={{ duration: 200, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "1280px 220px" }}
        />
      </motion.svg>

      {/* Soft white wash for content readability + bottom fade into page */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 80% at 35% 55%, rgba(255,255,255,0.70) 0%, rgba(255,255,255,0.25) 50%, transparent 80%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}
