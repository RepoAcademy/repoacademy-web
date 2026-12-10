import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { previewHeaders } from "./scripts/preview-headers.ts";

export default defineConfig({
  plugins: [react()],
  preview: { headers: previewHeaders },
});
