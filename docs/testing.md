# Testing

Kovex apps are tested with `node:test` and `inject`. `inject` runs a request through the app in memory: no port, no socket.

```ts
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { inject } from '@kovex/core/testing'
import app from '../src/app.ts'

test('GET /hello answers', async () => {
  const response = await inject(app, { path: '/hello' })
  assert.equal(response.status, 200)
})
```

Run it with the Node test runner and TypeScript loaded:

```sh
node --import tsx --test test/app.test.ts
```

## What to test

- Routes you wrote: the status and the body.
- Schemas: a request that should be refused gets a `422` with the path in `details`.
- Errors: each error entry maps its exception to the status you intended.

The test does not need `kovex dev` or `kovex build`.
