import { resolve } from "node:path";
import { defineConfig } from "vite";
import { previewHeaders } from "../scripts/preview-headers.ts";

export default defineConfig({
  build: {
    outDir: ".content-test-dist",
    rolldownOptions: { input: resolve("e2e/fixtures/content.html") },
  },
  preview: { headers: previewHeaders },
});
