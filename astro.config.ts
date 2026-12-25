import node from "@astrojs/node";
import react from "@astrojs/react";
import { defineConfig, fontProviders } from "astro/config";
import emdash, { local } from "emdash/astro";
import { sqlite } from "emdash/db";

export default defineConfig({
  output: "server",
  adapter: node({
    mode: "standalone",
  }),
  fonts: [
    {
      name: "Mochiy Pop P One",
      cssVariable: "--font-mochiy-pop-p-one",
      provider: fontProviders.google(),
      styles: ["normal"],
    },
  ],
  image: {
    layout: "constrained",
    responsiveStyles: true,
  },
  integrations: [
    react(),
    emdash({
      database: sqlite({ url: "file:./data.db" }),
      storage: local({
        directory: "./uploads",
        baseUrl: "/_emdash/api/media/file",
      }),
    }),
  ],
  server: {
    host: true,
  },
  devToolbar: {
    enabled: true,
    placement: "bottom-right",
  },
});
