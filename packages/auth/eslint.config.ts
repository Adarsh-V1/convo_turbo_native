import { defineConfig } from "eslint/config";

import { baseConfig, restrictEnvAccess } from "@qatta/eslint-config/base";

export default defineConfig(
  {
    ignores: ["script/**"],
  },
  baseConfig,
  restrictEnvAccess,
);
