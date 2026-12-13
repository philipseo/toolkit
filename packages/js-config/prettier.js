import { createRequire } from 'node:module';

// 플러그인 객체는 Prettier CLI가 설치 안 된 선택 파서까지 읽다 실패하고, 이름만 주면 pnpm 소비처에서 못 찾는다
const sortImports = createRequire(import.meta.url).resolve(
  '@ianvs/prettier-plugin-sort-imports',
);

/** @type {import("prettier").Config} */
const config = {
  arrowParens: 'always',
  bracketSpacing: true,
  htmlWhitespaceSensitivity: 'css',
  insertPragma: false,
  bracketSameLine: false,
  proseWrap: 'always',
  quoteProps: 'as-needed',
  requirePragma: false,
  useTabs: false,
  semi: true,
  singleQuote: true,
  printWidth: 80,
  tabWidth: 2,
  trailingComma: 'all',
  endOfLine: 'lf',
  plugins: [sortImports],
  importOrder: [
    '^@nestjs/',
    '',
    '^react',
    '',
    '^next',
    '',
    '<BUILTIN_MODULES>',
    '<THIRD_PARTY_MODULES>',
    '',
    '^[./]',
  ],
  importOrderParserPlugins: ['typescript', 'jsx', 'decorators-legacy'],
};

export default config;
