# Build: the kovex command

`@kovex/build` gives you the `kovex` command. Run it with `pnpm exec kovex` in a project that has it installed.

## kovex dev

```sh
pnpm exec kovex dev src/app.ts
pnpm exec kovex dev src/app.ts --port 4000
```

The live loop:

- Route and controller changes hot-swap without a restart.
- Configuration and entry changes restart the process.
- A crash is caught and the server comes back when the code is fixed.
- Type errors are printed beside the server while you edit.
- Swagger UI at `/docs` and the OpenAPI document at `/openapi.json`, when the `Docs` plugin is installed. Both are on in development and off in production unless you turn them on.

## kovex build

```sh
pnpm exec kovex build src/app.ts --out dist
node dist/server.mjs
```

1. Type-checks the whole project with the `tsconfig.json` beside the nearest `package.json`. It stops on any error.
2. Imports the app and reads its routes and schemas, then generates the validators.
3. Bundles one file with esbuild. The file listens on `PORT`, or 3000.

Pass `--no-typecheck` to skip step 1. Narrow `include` in `tsconfig.json` if the check covers too much.

## Options

| Option | Command | Meaning |
|---|---|---|
| `--port` | `dev` | Port to listen on, default 3000 |
| `--out` | `build` | Output directory |
| `--no-typecheck` | `build` | Skip the type check |

## When something fails

- A type error stops `kovex build` and lists the file and line.
- A `tsconfig.json` without `"types": ["node"]` fails the check under TypeScript 7.
- If the bundled file behaves differently from `kovex dev`, rebuild first, then compare the two with the same request.
