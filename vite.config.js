import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" agar hasil build bisa dibuka dari sub-folder (mis. GitHub Pages)
export default defineConfig({
  plugins: [react()],
  base: "./",
});
