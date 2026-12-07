import { defineConfig } from "lint-staged/config";

export default defineConfig({
  "*.{js,jsx,ts,tsx,mjs,cjs}": "pnpm run lint",
  "*": "oxfmt --no-error-on-unmatched-pattern",
});
