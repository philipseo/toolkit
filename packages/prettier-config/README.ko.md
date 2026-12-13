# @philipseo/prettier-config

[English](README.md) | [한국어](README.ko.md)

Prettier 공용 설정입니다. import는
[`@ianvs/prettier-plugin-sort-imports`](https://github.com/IanVS/prettier-plugin-sort-imports)가
아래 순서로 정렬하고, 묶음 사이에 빈 줄을 둡니다.

1. `@nestjs/*`
2. `react*`
3. `next*`
4. Node.js 내장 모듈과 그 밖의 패키지
5. 상대 경로 import

`import './init'`처럼 부수 효과만 있는 import는 움직이지 않아서, 모듈을 불러오는
순서가 쓴 그대로 유지됩니다. 데코레이터가 있는 파일(NestJS)도 다룹니다.

## 설치

```bash
pnpm add -D @philipseo/prettier-config prettier
```

## 쓰는 법

```js
// prettier.config.js
import config from '@philipseo/prettier-config';

export default config;
```

`package.json`에 적어도 됩니다.

```json
{
  "prettier": "@philipseo/prettier-config"
}
```
