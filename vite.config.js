import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Same port and output folder as the old Create React App setup,
// so `npm start` and any hosting that serves `build/` keep working.
export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  preview: { port: 3000 },
  build: { outDir: "build" },
});
