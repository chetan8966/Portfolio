import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

// The components/lib/data files import each other with the "@/..." alias that
// the original Next.js project used (jsconfig mapped "@/*" -> "./*"). Here the
// app code lives under src/, so "@" resolves there.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  // No source maps shipped to the browser (matches the original's production
  // hygiene). Plain <img>/<svg> assets, so no image optimizer needed.
  build: {
    sourcemap: false,
  },
});
