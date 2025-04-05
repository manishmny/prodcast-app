import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "off", // Disable 'Unexpected any' error
      "@typescript-eslint/no-unused-vars": [
        "warn", // Change 'unused variables' errors to warnings
        { "argsIgnorePattern": "^_", "varsIgnorePattern": "^_" }
      ],
      "prefer-const": "warn", // Warn instead of error for 'prefer const'
      "react/no-unescaped-entities": "off", // Disable unescaped entities error
      "@typescript-eslint/no-non-null-asserted-optional-chain": "warn" // Change non-null assertion error to warning
    }
  }
];

export default eslintConfig;
