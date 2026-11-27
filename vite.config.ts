import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// relative base keeps the build drop-in compatible with GitHub Pages
// (abubakarpial.github.io/artifacts/) and any subdirectory host
export default defineConfig({
  base: "./",
  plugins: [react()],
});
