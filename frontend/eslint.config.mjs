import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"
import eslintPluginTailwindCss from "eslint-plugin-tailwindcss"

const eslintConfig = defineConfig([
  eslintPluginTailwindCss.configs["flat/recommended"] ||
    eslintPluginTailwindCss.configs.recommended,
  ...nextVitals,
  ...nextTs,
  {
    settings: {
      tailwindcss: {
        cssConfigPath: "./app/globals.css",
      },
    },
    rules: {
      // Style (formerly Prettier)
      quotes: ["error", "double"],
      semi: ["error", "never"],
      "comma-dangle": ["error", "always-multiline"],
      "object-curly-spacing": ["error", "always"],
      "array-bracket-spacing": ["error", "never"],
      "arrow-parens": ["error", "as-needed"],
      "arrow-spacing": ["error", { before: true, after: true }],
      indent: ["error", 2, { SwitchCase: 1 }],
      "max-len": [
        "error",
        {
          code: 90,
          ignoreUrls: true,
          ignoreStrings: true,
          ignoreTemplateLiterals: true,
          ignoreComments: true,
        },
      ],

      // Non-style
      "no-console": "warn",
      "arrow-body-style": ["error", "as-needed"],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
])

export default eslintConfig
