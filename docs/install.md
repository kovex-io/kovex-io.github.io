# Install

## Requirements

- Node 22.18 or newer.
- pnpm. The examples use pnpm; npm and yarn also work for installing packages.
- ESM. Kovex is ESM only. Use `.ts` relative imports as the examples do.

## Packages

| Package | Use it for |
|---|---|
| `@kovex/core` | The app, routing, the request pipeline, and the plugins under `@kovex/core/<name>` |
| `@kovex/build` | The `kovex` command: `dev` and `build` |

```sh
pnpm add @kovex/core
pnpm add -D @kovex/build
```

Each plugin is its own import path, so an app carries only the plugins it uses:

```ts
import { Validation } from '@kovex/core/validation'
```

## TypeScript setup

`kovex build` type-checks the whole project before it bundles. Put a `tsconfig.json` beside your `package.json` that lists the Node types:

```json
{
  "compilerOptions": {
    "target": "ES2023",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "types": ["node"]
  },
  "include": ["src"]
}
```

Without `"types": ["node"]` the build fails its type check under the TypeScript 7 defaults. Pass `--no-typecheck` to skip the check.

## Check the install

```sh
pnpm exec kovex --help
```

## Version

The current release is `0.1.0`. It is pre-alpha: the API can still change between minor versions. The release history is in the [Kovex changelog](https://github.com/kovex-io/kovex/blob/main/CHANGELOG.md).
