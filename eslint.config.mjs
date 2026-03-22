{
  "extends": [
    "eslint:recommended",
    "plugin:prettier/recommended"
  ],
  "plugins": ["prettier"],
  "rules": {
    // дополнительные правила качества кода (если нужны)
    "no-unused-vars": "warn",
    "no-console": "off"
  },
  "env": {
    "node": true,
    "es2021": true
  }
}