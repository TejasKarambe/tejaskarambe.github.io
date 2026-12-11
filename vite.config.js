import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";

/**
 * Copies dist/index.html to dist/404.html after production builds so GitHub Pages
 * serves the React Router app cleanly when refreshing or deep-linking subroutes.
 */
function githubPagesSpaFallback() {
  return {
    name: "github-pages-spa-fallback",
    closeBundle() {
      const distDir = path.resolve(process.cwd(), "dist");
      const indexHtml = path.join(distDir, "index.html");
      const notFoundHtml = path.join(distDir, "404.html");
      if (fs.existsSync(indexHtml)) {
        fs.copyFileSync(indexHtml, notFoundHtml);
      }
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [react(), githubPagesSpaFallback()],
});
