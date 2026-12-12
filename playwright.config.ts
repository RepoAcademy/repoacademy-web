import { defineConfig } from "@playwright/test";

const host = "127.0.0.1";
const port = Number(process.env.PLAYWRIGHT_PORT ?? 43173);
const fixturePort = port + 1;
const url = `http://${host}:${port}`;
const requestedEngine = process.env.PLAYWRIGHT_ENGINE;
if (
  requestedEngine !== undefined &&
  requestedEngine !== "chromium" &&
  requestedEngine !== "firefox" &&
  requestedEngine !== "webkit"
) {
  throw new Error("PLAYWRIGHT_ENGINE deve ser chromium, firefox ou webkit.");
}

export default defineConfig({
  testDir: "./e2e",
  use: {
    baseURL: url,
    browserName: requestedEngine ?? "chromium",
    channel: process.env.PLAYWRIGHT_CHANNEL,
  },
  webServer: [
    {
      command: `npm run preview -- --host ${host} --port ${port} --strictPort`,
      url,
    },
    {
      command: `npm run build:content-test && vite preview --config e2e/vite.content.config.ts --host ${host} --port ${fixturePort} --strictPort`,
      url: `http://${host}:${fixturePort}/e2e/fixtures/content.html`,
    },
  ],
});
