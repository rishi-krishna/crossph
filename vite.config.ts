import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        holdings: resolve(__dirname, "index.html"),
        educators: resolve(__dirname, "educators.html")
      }
    }
  }
});
