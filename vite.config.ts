import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(() => {
  const pagesBase = process.env.GITHUB_ACTIONS === "true" ? "/Exam/" : "/";

  return {
    base: pagesBase,
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: "autoUpdate",
        includeAssets: ["icon.svg", "apple-touch-icon.png", "pwa-192x192.png", "pwa-512x512.png"],
        manifest: {
          id: pagesBase,
          name: "TEaG3 Exam · السبورة البيضاء",
          short_name: "TEaG3 Exam",
          description: "بوابة الامتحانات الإلكترونية، مع الاحتفاظ بتطبيق السبورة التعليمية.",
          theme_color: "#08111f",
          background_color: "#08111f",
          display: "standalone",
          orientation: "any",
          start_url: pagesBase,
          scope: pagesBase,
          dir: "rtl",
          lang: "ar",
          icons: [
            { src: `${pagesBase}pwa-192x192.png`, sizes: "192x192", type: "image/png", purpose: "any" },
            { src: `${pagesBase}pwa-512x512.png`, sizes: "512x512", type: "image/png", purpose: "any" },
            { src: `${pagesBase}pwa-maskable-512x512.png`, sizes: "512x512", type: "image/png", purpose: "maskable" },
          ],
        },
        workbox: {
          globPatterns: ["**/*.{js,css,html,ico,png,svg,woff,woff2}"],
          globIgnores: ["assets/**/*.pdf"],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: "CacheFirst",
              options: {
                cacheName: "google-fonts-cache",
                expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 },
                cacheableResponse: { statuses: [0, 200] },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: "CacheFirst",
              options: {
                cacheName: "gstatic-fonts-cache",
                expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 },
                cacheableResponse: { statuses: [0, 200] },
              },
            },
          ],
        },
      }),
      {
        name: "copy-unbundled-src-assets",
        apply: "build",
        closeBundle(error?: Error) {
          if (error) return;
          const distDir = path.resolve(rootDir, "dist");
          const srcAssets = path.resolve(rootDir, "src/assets");
          const distAssets = path.resolve(distDir, "src/assets");
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: {
          exam: path.resolve(rootDir, "index.html"),
          lecture: path.resolve(rootDir, "lecture.html"),
        },
      },
    },
    resolve: {
      alias: { "@": rootDir },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== "true",
      watch: process.env.DISABLE_HMR === "true" ? null : {},
    },
  };
});
