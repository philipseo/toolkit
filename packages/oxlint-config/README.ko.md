# @philipseo/oxlint-config

[English](README.md) | [한국어](README.ko.md)

타입 정보를 쓰는 규칙까지 켠 [Oxlint](https://oxc.rs/docs/guide/usage/linter)
공용 설정입니다.

## 설치

```bash
pnpm add -D @philipseo/oxlint-config oxlint oxlint-tsgolint
```

타입 정보를 쓰는 규칙은 `oxlint-tsgolint`가 돌립니다. 가장 가까운
`tsconfig.json`을 읽으며, 그 파일에 `baseUrl`이 있으면 안 됩니다.

## 프리셋

- `base` — ESLint recommended와 typescript-eslint `recommended` +
  `recommended-type-checked` 규칙
- `react` — `base`에 React hooks, React Compiler, React Refresh(Vite) 규칙을
  더함

## 쓰는 법

```ts
// oxlint.config.ts
import base from '@philipseo/oxlint-config/base';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [base],
});
```

`@philipseo/oxlint-config/react`도 같은 방법으로 씁니다.

## `@philipseo/configs`의 ESLint 프리셋과 다른 점

- 타입 정보를 쓰는 규칙(예: `no-floating-promises`)이 켜져 있습니다.
- `react-hooks/config`와 `react-hooks/gating`은 Oxlint에 없습니다.
- `no-undef`는 Oxlint에서 아직 실험 단계라 껐습니다.
- `nest` 프리셋은 없어졌습니다. Jest와 Node 전역 변수만 더하던 것이라 `base`를
  씁니다.
