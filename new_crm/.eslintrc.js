module.exports = {
  root: true,
  env: {
    browser: true,
    es2022: true,
    node: true
  },
  extends: [
    'eslint:recommended',
    'plugin:prettier/recommended'
  ],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module'
  },
  plugins: ['prettier'],
  rules: {
    'prettier/prettier': 'error',
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    'no-debugger': 'warn',
    'no-alert': 'warn'
  },
  overrides: [
    {
      files: ['tests/**/*.test.ts', 'tests/**/*.test.js'],
      env: {
        vitest: true
      }
    }
  ],
  ignorePatterns: [
    'node_modules/',
    'dist/',
    'electron-dist/',
    'deploy/',
    'vendor/',
    'coverage/',
    'playwright-report/',
    '*.config.js',
    '*.config.ts'
  ]
};