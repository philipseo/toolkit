# @philipseo/lefthook-config

[한국어](README.md) | [English](README.en.md)

여러 저장소가 같이 쓰는 [Lefthook](https://lefthook.dev) 설정입니다. 파일 하나가
`pre-commit` job 하나를 더하고, 각 job은 스테이지한 파일만 대상으로 돕니다.

| 파일               | 하는 일                                                               |
| ------------------ | --------------------------------------------------------------------- |
| `oxlint.yml`       | JavaScript·TypeScript 파일에 `oxlint --fix`                           |
| `prettier.yml`     | Prettier가 다루는 파일에 `prettier --write`                           |
| `rustfmt-2024.yml` | edition 2024로 `rustfmt`. 스테이지하지 않은 하위 모듈은 건드리지 않음 |
| `gitleaks.yml`     | 스테이지한 변경에 비밀값이 있으면 커밋을 막음                         |

파일을 고치는 job은 고친 내용을 커밋에 다시 넣습니다. `oxlint.yml`과
`prettier.yml`은 `pnpm exec`로 그 저장소에 설치된 판을 씁니다. `gitleaks.yml`은
`PATH`에 [gitleaks](https://github.com/gitleaks/gitleaks)가 있어야 하고, 없으면
커밋을 막습니다.

이 패키지는 npm에 올리지 않습니다. 릴리스하면 `@philipseo/lefthook-config@0.1.0`
같은 git 태그가 생기고, 각 저장소는 이 태그를 고정해 씁니다.

## 쓰는 법

job을 돌릴 순서대로 파일을 적습니다. `gitleaks.yml`은 고친 파일을 검사하도록 맨
뒤에 둡니다.

```yaml
# lefthook.yml
remotes:
  - git_url: https://github.com/philipseo/toolkit
    ref: '@philipseo/lefthook-config@0.1.0'
    configs:
      - packages/lefthook-config/oxlint.yml
      - packages/lefthook-config/prettier.yml
      - packages/lefthook-config/gitleaks.yml
```

### pnpm 저장소

```bash
pnpm add -D lefthook
```

`pnpm-workspace.yaml`에서 lefthook의 설치 스크립트를 허용합니다. 그러면
`pnpm install` 때 Git 훅이 걸립니다.

```yaml
allowBuilds:
  lefthook: true
```

### 그 밖의 저장소

Lefthook은 기계마다 한 번 설치하고, 훅은 클론마다 한 번 겁니다.

```bash
npm install -g lefthook
lefthook install
```

전에 Husky를 쓰던 클론이면 `lefthook install --reset-hooks-path`를 한 번
실행합니다.
