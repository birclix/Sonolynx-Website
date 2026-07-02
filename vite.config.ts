// TanStack Start configuration for SonuLabs.
// Plugins include: tanstackStart, viteReact, tailwindcss, tsConfigPaths.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
// @cloudflare/vite-plugin builds from this — wrangler.jsonc main alone is insufficient.
export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  // Production target: Fly.io (via Docker + Hono shim)
});
