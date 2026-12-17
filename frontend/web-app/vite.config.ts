import { reactRouter } from "@react-router/dev/vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    tailwindcss(),
    reactRouter(),
  ],
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    host: true,
    allowedHosts: [
      "app.zero.local", // for local development
      ".trycloudflare.com", // for cloudflare proxy
    ],
    // proxy: {
    //   '/auth': {
    //     target: 'http://nginx-zero',
    //     headers: { Host: 'api.zero.local' },
    //   },
    //   '/api': {
    //     target: 'http://nginx-zero',
    //     headers: { Host: 'api.zero.local' },
    //   },
    //   '/sanctum': {
    //     target: 'http://nginx-zero',
    //     headers: { Host: 'api.zero.local' },
    //   },
    // },
  },
});
