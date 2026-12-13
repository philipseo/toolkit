# @philipseo/typescript-config

[English](README.md) | [한국어](README.ko.md)

TypeScript 공용 설정입니다. `compilerOptions`만 정하므로 `include`·`exclude`는
쓰는 프로젝트에서 정합니다. TypeScript 6과 7에서 동작합니다.

## 설치

```bash
pnpm add -D @philipseo/typescript-config typescript
```

## 프리셋

- `base` — DOM 없음, `moduleResolution: bundler`, `verbatimModuleSyntax`
- `react` — `base`에 DOM 라이브러리와 `"jsx": "react-jsx"`를 더함
- `node` — `base`에 `module`·`moduleResolution: nodenext`와 `"types": ["node"]`
- `nest` — `node`에 NestJS가 쓰는 옛 데코레이터 옵션(`experimentalDecorators`,
  `emitDecoratorMetadata`)과 `"strictPropertyInitialization": false`를 더함

`node`와 `nest`는 쓰는 프로젝트에 `@types/node`가 있어야 합니다. 모듈을 Node와
같은 방식으로 찾으므로, `verbatimModuleSyntax`와 함께 쓰는 ESM 프로젝트는
`package.json`에 `"type": "module"`이 있어야 합니다.

## 쓰는 법

```json
{
  "extends": "@philipseo/typescript-config/base.json",
  "include": ["src"]
}
```

`react.json`, `node.json`, `nest.json`도 같은 방법으로 씁니다.
