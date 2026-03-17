import { defineConfig } from "eslint/config";

import { baseConfig } from "@qatta/eslint-config/base";

export default defineConfig(
  {
    ignores: ["dist/**"],
  },
  baseConfig,
);
