# @philipseo/oxlint-config

[English](README.md) | [한국어](README.ko.md)

Shared [Oxlint](https://oxc.rs/docs/guide/usage/linter) configs with type-aware
rules turned on.

## Install

```bash
pnpm add -D @philipseo/oxlint-config oxlint oxlint-tsgolint
```

`oxlint-tsgolint` runs the type-aware rules. It reads the nearest
`tsconfig.json`, which must not use `baseUrl`.

## Presets

- `base` — ESLint recommended and typescript-eslint `recommended` +
  `recommended-type-checked` rules
- `react` — `base` plus React hooks, React Compiler and React Refresh (Vite)
  rules

## Usage

```ts
// oxlint.config.ts
import base from '@philipseo/oxlint-config/base';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [base],
});
```

Use `@philipseo/oxlint-config/react` the same way.

## Differences from the ESLint presets in `@philipseo/configs`

- Type-aware rules (for example `no-floating-promises`) are on.
- `react-hooks/config` and `react-hooks/gating` are not available in Oxlint.
- `no-undef` is off because Oxlint still marks it experimental.
- The `nest` preset is gone. It only added Jest and Node globals; use `base`.
