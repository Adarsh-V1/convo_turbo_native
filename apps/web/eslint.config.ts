import { defineConfig } from "eslint/config";

import { baseConfig, restrictEnvAccess } from "@qatta/eslint-config/base";
import { nextjsConfig } from "@qatta/eslint-config/nextjs";
import { reactConfig } from "@qatta/eslint-config/react";

export default defineConfig(
  {
    ignores: [".next/**"],
  },
  baseConfig,
  reactConfig,
  nextjsConfig,
  restrictEnvAccess,
);
