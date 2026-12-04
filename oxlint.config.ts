import cloudflare from "@cloudflare/oxlint-config";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [cloudflare],
  env: {
    ...cloudflare.env,
    astro: true,
  },
  ignorePatterns: [...cloudflare.ignorePatterns, "emdash-env.d.ts"],
});
