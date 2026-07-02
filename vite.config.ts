// TanStack Start configuration for SonuLabs.
// Vercel: Nitro adapter (VERCEL=1). Fly.io / Cloudflare: default Cloudflare build output.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { nitro } from "nitro/vite";

const isVercel = process.env.VERCEL === "1";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  // Cloudflare plugin conflicts with Nitro; disable on Vercel builds.
  cloudflare: isVercel ? false : undefined,
  plugins: isVercel ? [nitro()] : [],
});
