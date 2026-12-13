# @philipseo/js-config

[English](README.md) | [한국어](README.ko.md)

JavaScript·TypeScript 프로젝트가 같이 쓰는 Oxlint, Prettier, TypeScript
설정입니다. 세 도구는 선택 peer 의존성이라 쓰는 도구만 설치하면 됩니다.

## 설치

```bash
pnpm add -D @philipseo/js-config oxlint oxlint-tsgolint prettier typescript
```

## Oxlint

타입 정보를 쓰는 규칙이 켜져 있고, 이 규칙은 `oxlint-tsgolint`가 돌립니다. 가장
가까운 `tsconfig.json`을 읽으며, 그 파일에 `baseUrl`이 있으면 안 됩니다.

- `oxlint/base` — ESLint recommended와 typescript-eslint `recommended` +
  `recommended-type-checked` 규칙
- `oxlint/react` — `oxlint/base`에 React hooks, React Compiler, React
  Refresh(Vite) 규칙을 더함

```ts
// oxlint.config.ts
import base from '@philipseo/js-config/oxlint/base';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [base],
});
```

`@philipseo/js-config/oxlint/react`도 같은 방법으로 씁니다.

`@philipseo/configs`의 ESLint 프리셋과 다른 점:

- 타입 정보를 쓰는 규칙(예: `no-floating-promises`)이 켜져 있습니다.
- `react-hooks/config`와 `react-hooks/gating`은 Oxlint에 없습니다.
- `no-undef`는 Oxlint에서 아직 실험 단계라 껐습니다.
- `nest` 프리셋은 없어졌습니다. Jest와 Node 전역 변수만 더하던 것이라 `base`를
  씁니다.

## Prettier

import는
[`@ianvs/prettier-plugin-sort-imports`](https://github.com/IanVS/prettier-plugin-sort-imports)가
아래 순서로 정렬하고, 묶음 사이에 빈 줄을 둡니다.

1. `@nestjs/*`
2. `react*`
3. `next*`
4. Node.js 내장 모듈과 그 밖의 패키지
5. 상대 경로 import

`import './init'`처럼 부수 효과만 있는 import는 움직이지 않아서, 모듈을 불러오는
순서가 쓴 그대로 유지됩니다. 데코레이터가 있는 파일(NestJS)도 다룹니다.

```js
// prettier.config.js
import config from '@philipseo/js-config/prettier';

export default config;
```

`package.json`에 적어도 됩니다.

```json
{
  "prettier": "@philipseo/js-config/prettier"
}
```

## TypeScript

`compilerOptions`만 정하므로 `include`·`exclude`는 쓰는 프로젝트에서 정합니다.
TypeScript 6과 7에서 동작합니다.

- `typescript/base.json` — DOM 없음, `moduleResolution: bundler`,
  `verbatimModuleSyntax`
- `typescript/react.json` — `base`에 DOM 라이브러리와 `"jsx": "react-jsx"`를
  더함
- `typescript/node.json` — `base`에서 `module`·`moduleResolution`을 `nodenext`로
  바꾸고 `"types": ["node"]`를 더함
- `typescript/nest.json` — `node`에 NestJS가 쓰는 옛 데코레이터
  옵션(`experimentalDecorators`, `emitDecoratorMetadata`)과
  `"strictPropertyInitialization": false`를 더함

`node`와 `nest`는 쓰는 프로젝트에 `@types/node`가 있어야 합니다. 모듈을 Node와
같은 방식으로 찾으므로, `verbatimModuleSyntax`와 함께 쓰는 ESM 프로젝트는
`package.json`에 `"type": "module"`이 있어야 합니다.

```json
{
  "extends": "@philipseo/js-config/typescript/base.json",
  "include": ["src"]
}
```

`react.json`, `node.json`, `nest.json`도 같은 방법으로 씁니다.
