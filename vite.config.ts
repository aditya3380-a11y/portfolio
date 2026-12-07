import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: "es2020",
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ["gsap", "lenis"],
          three: ["three"],
          "react-three": ["@react-three/fiber", "@react-three/drei"],
        }
      }
    }
  }
});
