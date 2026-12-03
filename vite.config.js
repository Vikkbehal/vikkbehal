import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  // Keep the output folder name the old setup used, so hosting settings still work.
  build: { outDir: "build" },
});
