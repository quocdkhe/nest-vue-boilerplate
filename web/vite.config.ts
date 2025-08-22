import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000, // frontend runs on 3000
    strictPort: true, // fail if 3000 is busy instead of switching
    host: true, // allow access from Docker/VM
    proxy: {
      "/api": {
        target: "http://localhost:8000", // backend API
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
