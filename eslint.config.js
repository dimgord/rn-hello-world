// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  { ignores: ['dist/*'] },
  // Node scripts run outside the app bundle.
  {
    files: ['app.config.js', 'scripts/**/*.js'],
    languageOptions: { globals: { __dirname: 'readonly' } },
  },
]);
