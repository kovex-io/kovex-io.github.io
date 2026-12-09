# Getting started

This takes about five minutes. You need Node 22.18 or newer and pnpm.

## 1. Install

```sh
mkdir hello-kovex && cd hello-kovex
pnpm init
pnpm add @kovex/core
pnpm add -D @kovex/build typescript @types/node
```

`@kovex/core` is the framework. `@kovex/build` gives you the `kovex` command. TypeScript and `@types/node` are needed because `kovex build` type-checks your project.

## 2. Write the app

Create `src/app.ts`:

```ts
import { Kovex, HttpError } from '@kovex/core'

const app = new Kovex()

app.get('/hello', () => ({ message: 'hello from Kovex' }))
app.get('/users/:id', (ctx) => ({ id: ctx.params.id }))
app.get('/fail', () => { throw new HttpError(409, 'conflict example') })

export default app
```

The default export is the app. Do not call `app.listen()` here. The command you run does the listening.

## 3. Run it

```sh
pnpm exec kovex dev src/app.ts
```

Open `http://127.0.0.1:3000/hello`. Edit `src/app.ts` and save: the running server shows the change without a restart.

## 4. Build it

```sh
pnpm exec kovex build src/app.ts --out dist
node dist/server.mjs
```

`kovex build` writes one bundled file. The file listens on `PORT`, or 3000.

## Next

- [Install](./install) lists the requirements and the TypeScript setup.
- [Concepts](./concepts) explains routes, errors and validation.
- [Plugins](./plugins) adds CORS, auth, validation of request bodies, sessions, and more.
