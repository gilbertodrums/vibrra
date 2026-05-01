import eslint from "@eslint/js";
import tseslint from "typescript-eslint";
import security from "eslint-plugin-security";
import eslintConfigPrettier from "eslint-config-prettier";

/**
 * Base ESLint flat config for the S,tton monorepo.
 * Includes: TypeScript strict type-checked rules, security plugin, Prettier compat.
 *
 * @param {object} options
 * @param {string} options.tsconfigRootDir - Absolute path to the workspace root (use import.meta.dirname)
 * @returns {import("typescript-eslint").Config}
 */
export function createBaseConfig({ tsconfigRootDir }) {
  return tseslint.config(
    eslint.configs.recommended,
    ...tseslint.configs.strictTypeChecked,
    security.configs.recommended,
    eslintConfigPrettier,
    {
      languageOptions: {
        parserOptions: {
          projectService: {
            allowDefaultProject: ["*.mjs", "*.js"],
          },
          tsconfigRootDir,
        },
      },
      rules: {
        // --- TypeScript strict rules ---
        "@typescript-eslint/no-explicit-any": "error",
        "@typescript-eslint/no-floating-promises": "error",
        "@typescript-eslint/no-misused-promises": "error",
        "@typescript-eslint/no-unused-vars": [
          "error",
          { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
        ],
        "@typescript-eslint/consistent-type-imports": [
          "error",
          { prefer: "type-imports", fixStyle: "inline-type-imports" },
        ],
        "@typescript-eslint/no-import-type-side-effects": "error",

        // --- General quality ---
        "no-console": ["warn", { allow: ["warn", "error"] }],
        eqeqeq: ["error", "always"],
        "no-eval": "error",
        "no-implied-eval": "error",
        "prefer-const": "error",
      },
    },
    {
      files: ["**/*.mjs", "**/*.js"],
      ...tseslint.configs.disableTypeChecked,
    },
    {
      ignores: [
        "**/dist/**",
        "**/node_modules/**",
        "**/.next/**",
        "**/.turbo/**",
        "**/coverage/**",
      ],
    },
  );
}
