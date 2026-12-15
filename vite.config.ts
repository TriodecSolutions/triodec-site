import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, type PluginOption } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

// Vercel sets VERCEL=1. That build must emit the Build Output API (.vercel/output)
// via Nitro. The Cloudflare plugin emits a Worker bundle, which Vercel cannot route,
// so every URL comes back as NOT_FOUND. Cloudflare stays build-only for non-Vercel builds.
const isVercel = process.env.VERCEL === "1";

export default defineConfig(async ({ command }) => {
  const plugins: PluginOption[] = [tailwindcss(), tsConfigPaths({ projects: ["./tsconfig.json"] })];

  if (!isVercel && command === "build") {
    const { cloudflare } = await import("@cloudflare/vite-plugin");
    plugins.push(cloudflare({ viteEnvironment: { name: "ssr" } }));
  }

  plugins.push(
    tanstackStart({
      server: { entry: "server" },
      importProtection: {
        behavior: "error",
        client: {
          files: ["**/*.server.*", "**/server/**"],
          specifiers: ["server-only"],
        },
      },
    }),
    viteReact(),
  );

  if (isVercel) {
    plugins.push(nitro({ preset: "vercel" }));
  }

  return {
    plugins,
    resolve: {
      alias: {
        "@": `${process.cwd()}/src`,
      },
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    // TanStack's server entry uses virtual modules the dep pre-bundler cannot resolve.
    optimizeDeps: {
      exclude: ["@tanstack/start-server-core"],
    },
    server: {
      host: "localhost",
      port: 8080,
      watch: {
        awaitWriteFinish: {
          stabilityThreshold: 1000,
          pollInterval: 100,
        },
      },
    },
  };
});
