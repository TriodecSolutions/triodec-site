// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { nitro } from "nitro/vite";

// Vercel sets VERCEL=1. That build must emit the Build Output API (.vercel/output)
// via Nitro. The Cloudflare plugin emits a Worker bundle, which Vercel cannot route,
// so every URL comes back as NOT_FOUND.
const isVercel = process.env.VERCEL === "1";

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
export default defineConfig({
  cloudflare: !isVercel,
  tanstackStart: {
    server: { entry: "server" },
  },
  plugins: isVercel ? [nitro({ preset: "vercel" })] : [],
  // These imports are virtual modules filled in by the TanStack plugin.
  // Vite's dependency pre-bundler cannot resolve them, so that package must stay unbundled.
  vite: {
    optimizeDeps: {
      exclude: ["@tanstack/start-server-core"],
    },
  },
});
