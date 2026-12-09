---
layout: home

hero:
  name: Kovex
  text: A Node backend framework that is pleasant to develop with, and light.
  tagline: Pre-alpha. Kovex 0.1.0 is on npm. Node 22.18 or newer.
  actions:
    - theme: brand
      text: Get started
      link: /docs/getting-started
    - theme: alt
      text: Install
      link: /docs/install
---

<div class="hero-build">

The app is a route and a schema. `kovex build` reads them and generates the validators, so a request is checked before your code runs.

```ts
import { Kovex, route, t } from '@kovex/core'
import { Validation } from '@kovex/core/validation'

const app = new Kovex()
app.install(Validation)

const getUser = route({
  params: t.Object({ id: t.Integer({ minimum: 1 }) })
})
app.get('/users/:id', getUser, (ctx) => ({ id: ctx.params.id }))

export default app
```

Replies from that app, for three requests:

<BuildOutput />

</div>

```sh
pnpm add @kovex/core
pnpm add -D @kovex/build
```
