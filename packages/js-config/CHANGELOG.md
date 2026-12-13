# @philipseo/js-config

## 0.1.0

### Minor Changes

- 80716d1: Merge `@philipseo/oxlint-config`, `@philipseo/prettier-config` and
  `@philipseo/typescript-config` into one package. The configs are the same; only
  the import paths change:
  
  | Before                                     | After                                         |
  | ------------------------------------------ | --------------------------------------------- |
  | `@philipseo/oxlint-config/base`            | `@philipseo/js-config/oxlint/base`            |
  | `@philipseo/oxlint-config/react`           | `@philipseo/js-config/oxlint/react`           |
  | `@philipseo/prettier-config`               | `@philipseo/js-config/prettier`               |
  | `@philipseo/typescript-config/<name>.json` | `@philipseo/js-config/typescript/<name>.json` |
  
  Oxlint, Prettier and TypeScript are optional peer dependencies, so install only
  the tools you use.
