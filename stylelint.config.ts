import type { Config } from "stylelint";

export default {
  extends: [
    "stylelint-config-html/astro",
    "stylelint-config-standard",
    "stylelint-config-recess-order",
  ],
} satisfies Config;
