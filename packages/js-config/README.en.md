# @philipseo/js-config

[한국어](README.md) | [English](README.en.md)

Shared configs for JavaScript and TypeScript projects: Oxlint, Prettier and
TypeScript. The tools are optional peer dependencies, so install only the ones
you use.

## Install

```bash
pnpm add -D @philipseo/js-config oxlint oxlint-tsgolint prettier typescript
```

## Oxlint

Type-aware rules are on. `oxlint-tsgolint` runs them. It reads the nearest
`tsconfig.json`, which must not use `baseUrl`.

- `oxlint/base` — ESLint recommended and typescript-eslint `recommended` +
  `recommended-type-checked` rules
- `oxlint/react` — `oxlint/base` plus React hooks, React Compiler and React
  Refresh (Vite) rules

```ts
// oxlint.config.ts
import base from '@philipseo/js-config/oxlint/base';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [base],
});
```

Use `@philipseo/js-config/oxlint/react` the same way.

Differences from the ESLint presets in `@philipseo/configs`:

- Type-aware rules (for example `no-floating-promises`) are on.
- `react-hooks/config` and `react-hooks/gating` are not available in Oxlint.
- `no-undef` is off because Oxlint still marks it experimental.
- The `nest` preset is gone. It only added Jest and Node globals; use `base`.

## Prettier

Imports are sorted by
[`@ianvs/prettier-plugin-sort-imports`](https://github.com/IanVS/prettier-plugin-sort-imports)
in this order, with a blank line between groups:

1. `@nestjs/*`
2. `react*`
3. `next*`
4. Node.js built-in modules and other packages
5. Relative imports

Side-effect imports such as `import './init'` never move, so module load order
stays as written. Files with decorators (NestJS) are supported.

```js
// prettier.config.js
import config from '@philipseo/js-config/prettier';

export default config;
```

Or in `package.json`:

```json
{
  "prettier": "@philipseo/js-config/prettier"
}
```

## TypeScript

The configs only set `compilerOptions`, so set `include` / `exclude` in the
consuming project. Works with TypeScript 6 and 7.

- `typescript/base.json` — no DOM, `moduleResolution: bundler`,
  `verbatimModuleSyntax`
- `typescript/react.json` — `base` plus DOM libs and `"jsx": "react-jsx"`
- `typescript/node.json` — `base` with `module` / `moduleResolution: nodenext`
  and `"types": ["node"]`
- `typescript/nest.json` — `node` plus the legacy decorator options NestJS needs
  (`experimentalDecorators`, `emitDecoratorMetadata`) and
  `"strictPropertyInitialization": false`

`node` and `nest` expect `@types/node` in the consuming project. They resolve
modules as Node does, so with `verbatimModuleSyntax` an ESM project needs
`"type": "module"` in its `package.json`.

```json
{
  "extends": "@philipseo/js-config/typescript/base.json",
  "include": ["src"]
}
```

Use `react.json`, `node.json` or `nest.json` the same way.
