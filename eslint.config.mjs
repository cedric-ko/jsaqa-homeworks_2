import js from "@eslint/js";
import prettierConfig from "eslint-config-prettier";
import globals from "globals";

export default [
    {
        files: ["**/*.js"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                ...globals.node,
                ...globals.browser // если нужно
            }
        },
        rules: {
            ...js.configs.recommended.rules,
            // Правила качества кода (ESLint)
            "no-unused-vars": "warn",
            "no-console": "off"
        }
    },
    // Отключаем все правила ESLint, которые конфликтуют с Prettier
    prettierConfig
];