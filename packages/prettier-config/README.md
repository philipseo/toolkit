# @philipseo/prettier-config

[English](README.md) | [한국어](README.ko.md)

Shared Prettier config. Imports are sorted by
[`@ianvs/prettier-plugin-sort-imports`](https://github.com/IanVS/prettier-plugin-sort-imports)
in this order, with a blank line between groups:

1. `@nestjs/*`
2. `react*`
3. `next*`
4. Node.js built-in modules and other packages
5. Relative imports

Side-effect imports such as `import './init'` never move, so module load order
stays as written. Files with decorators (NestJS) are supported.

## Install

```bash
pnpm add -D @philipseo/prettier-config prettier
```

## Usage

```js
// prettier.config.js
import config from '@philipseo/prettier-config';

export default config;
```

Or in `package.json`:

```json
{
  "prettier": "@philipseo/prettier-config"
}
```
