import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" makes the built site work from any folder or sub-path (GitHub Pages, Vercel, a school server).
export default defineConfig({
  base: "./",
  plugins: [react()],
  css: { preprocessorOptions: { scss: { api: "modern-compiler" } } },
});
