/** @type {import("eslint").Linter.Config} */
module.exports = {
  root: true,
  extends: [
    'eslint:recommended',
    'next/core-web-vitals',
    'next/typescript',
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: './tsconfig.json',
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint'],
  rules: {
    // TypeScript
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/consistent-type-imports': 'error',
    '@typescript-eslint/no-non-null-assertion': 'warn',

    // React
    'react/no-unescaped-entities': 'off',
    'react/display-name': 'off',

    // General
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    'prefer-const': 'error',
    'no-var': 'error',
    'eqeqeq': 'error',
    'curly': 'error',

    // Next.js
    '@next/next/no-img-element': 'off',
  },
  ignorePatterns: [
    'node_modules/',
   

Продолжаю создавать файлы проекта. Следующие — оставшиеся конфигурации и утилиты.<longcat_tool_call>Write
<longcat_arg_key>file_path</longcat_arg_key>
<longcat_arg_value>olga-travel/.prettierrc.js</longcat_arg_value>
<longcat_arg_key>content</longcat_arg_key>
<longcat_arg_value>/** @type {import("prettier").Config} */
module.exports = {
  semi: true,
  trailingComma: 'all',
  singleQuote: true,
  printWidth: 100,
  tabWidth: 2,
  useTabs: false,
  bracketSpacing: true,
  bracketSameLine: false,
  arrowParens: 'always',
  endOfLine: 'lf',
  jsxSingleQuote: false,
  quoteProps: 'as-needed',

  // Tailwind CSS классы — сортировка
  plugins: ['prettier-plugin-tailwindcss'],

  // Порядок импортов
  importOrder: [
    '^react$',
    '^next/(.*)$',
    '<THIRD_PARTY_MODULES>',
    '^@/(.*)$',
    '^@/components/(.*)$',
    '^@/lib/(.*)$',
    '^@/hooks/(.*)$',
    '^@/utils/(.*)$',
    '^@/types/(.*)$',
    '^@/config/(.*)$',
    '^@/styles/(.*)$',
    '^@/public/(.*)$',
    '^[./]',
  ],
  importOrderSeparation: true,
  importOrderSortSpecifiers: true,

  overrides: [
    {
      files: '*.json',
      options: {
        printWidth: 80,
      },
    },
    {
      files: '*.md',
      options: {
        printWidth: 80,
        proseWrap: 'always',
      },
    },
  ],
};