import { defineConfig } from "eslint/config";

import { baseConfig } from "@qatta/eslint-config/base";
import { reactConfig } from "@qatta/eslint-config/react";

export default defineConfig(
  {
    ignores: [".expo/**", "expo-plugins/**"],
  },
  baseConfig,
  reactConfig,
);
