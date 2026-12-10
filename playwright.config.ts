import { defineConfig } from "@playwright/test";

const host = "127.0.0.1";
const port = 43173;
const url = `http://${host}:${port}`;

export default defineConfig({
  testDir: "./e2e",
  use: { baseURL: url },
  webServer: {
    command: `npm run preview -- --host ${host} --port ${port} --strictPort`,
    url,
  },
});
