import { resolve } from "node:path";
import { defineConfig } from "vite";
import vercel from "../vercel.json" with { type: "json" };

const headers = Object.fromEntries(
  vercel.headers.flatMap((rule) =>
    rule.headers.map(({ key, value }) => [key, value]),
  ),
);

export default defineConfig({
  build: {
    outDir: ".content-test-dist",
    rolldownOptions: { input: resolve("e2e/fixtures/content.html") },
  },
  preview: { headers },
});
