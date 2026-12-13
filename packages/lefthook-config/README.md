# @philipseo/lefthook-config

[English](README.md) | [한국어](README.ko.md)

Shared [Lefthook](https://lefthook.dev) configs. Each file adds one `pre-commit`
job that runs only on staged files:

| File               | Job                                                                  |
| ------------------ | -------------------------------------------------------------------- |
| `oxlint.yml`       | `oxlint --fix` on JavaScript and TypeScript files                    |
| `prettier.yml`     | `prettier --write` on files Prettier supports                        |
| `rustfmt-2024.yml` | `rustfmt` with edition 2024, without touching unstaged child modules |
| `gitleaks.yml`     | Blocks the commit when staged changes contain a secret               |

Jobs that change files add the changes back to the commit. `oxlint.yml` and
`prettier.yml` run the versions installed in the repository with `pnpm exec`.
`gitleaks.yml` needs [gitleaks](https://github.com/gitleaks/gitleaks) in `PATH`
and fails the commit without it.

This package is not published to npm. Releases create a git tag such as
`@philipseo/lefthook-config@0.1.0`, which repositories pin.

## Usage

List the files in the order the jobs should run. Put `gitleaks.yml` last so it
checks the fixed files.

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

### pnpm repositories

```bash
pnpm add -D lefthook
```

Allow its install script in `pnpm-workspace.yaml`. It installs the Git hooks on
`pnpm install`:

```yaml
allowBuilds:
  lefthook: true
```

### Other repositories

Install Lefthook once per machine, then the hooks once per clone:

```bash
npm install -g lefthook
lefthook install
```

If the clone used Husky before, run `lefthook install --reset-hooks-path` once.
