import { defineConfig } from "vite";
import react from "@vitejs/plugin-react"
import tailwindcss from '@tailwindcss/vite'
import path from "path";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  root: "./src", 
  build: {
    outDir: "../../wwwroot/dist",
    emptyOutDir: false,
    rollupOptions: {
      input: path.resolve(__dirname, "src/server.tsx"),
      output: {
        entryFileNames: "bundle.server.js",
        assetFileNames: "assets/[name].[ext]",
        format: "iife",
        globals: {
          react: "React",
          "react-dom": "ReactDOM"
        }
      },
    },
  },
});