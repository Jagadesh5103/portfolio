import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // GitHub Pages project site: https://jagadesh5103.github.io/portfolio/
  base: "/portfolio/",
});
