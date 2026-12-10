import { defineConfig } from "@playwright/test";

const host = "127.0.0.1";
const port = 43173;
const url = `http://${host}:${port}`;

export default defineConfig({
  testDir: "./e2e",
  use: { baseURL: url, channel: process.env.PLAYWRIGHT_CHANNEL },
  webServer: [
    {
      command: `npm run preview -- --host ${host} --port ${port} --strictPort`,
      url,
    },
    {
      command: `npm run build:content-test && vite preview --config e2e/vite.content.config.ts --host ${host} --port 43174 --strictPort`,
      url: `http://${host}:43174/e2e/fixtures/content.html`,
    },
  ],
});
