# @philipseo/typescript-config

[English](README.md) | [한국어](README.ko.md)

Shared TypeScript configs. They only set `compilerOptions`, so set `include` /
`exclude` in the consuming project. Works with TypeScript 6 and 7.

## Install

```bash
pnpm add -D @philipseo/typescript-config typescript
```

## Presets

- `base` — no DOM, `moduleResolution: bundler`, `verbatimModuleSyntax`
- `react` — `base` plus DOM libs and `"jsx": "react-jsx"`
- `node` — `base` with `module` / `moduleResolution: nodenext` and
  `"types": ["node"]`
- `nest` — `node` plus the legacy decorator options NestJS needs
  (`experimentalDecorators`, `emitDecoratorMetadata`) and
  `"strictPropertyInitialization": false`

`node` and `nest` expect `@types/node` in the consuming project. They resolve
modules as Node does, so with `verbatimModuleSyntax` an ESM project needs
`"type": "module"` in its `package.json`.

## Usage

```json
{
  "extends": "@philipseo/typescript-config/base.json",
  "include": ["src"]
}
```

Use `react.json`, `node.json` or `nest.json` the same way.
