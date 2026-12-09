# Core: the app

`@kovex/core` exports `Kovex`, the routing helpers, the schema helper `t`, and the error types.

## Create an app

```ts
import { Kovex } from '@kovex/core'

const app = new Kovex()
```

Register routes, plugins and controllers, then either export the app for `kovex dev` or `kovex build`, or start it yourself:

```ts
const { port, host } = await app.listen(3000)
```

`listen(port, host)` binds to `127.0.0.1` by default, so a development server is not exposed to the network. Set `host` (or `HOST=0.0.0.0` in a container) to change it.

Configuration is frozen by the first `listen()` or `handler()`. Changing the app after that throws.

## Routes

```ts
app.get(path, handler)
app.get(path, route(options), handler)
```

Methods: `get`, `post`, `put`, `patch`, `delete`. A handler gets a context `ctx` with `params`, `query`, `headers`, `body` and `rawBody`, and returns a value. Returning a value sends it as JSON. Use `ctx.reply(status, body)` to choose the status.

```ts
app.post('/users', route({ body: t.Object({ name: t.String() }) }), (ctx) => ctx.reply(201, ctx.body))
```

`app.routes()` lists the registered routes as `method` and `pattern`, which is useful for logs and tests.

## Plugins and controllers

```ts
app.install(Validation)          // a plugin, from its own import path
app.controllers([UserController])
```

The order of plugins matters only where a plugin says so. Each plugin page lists its phase.

## Logging

`app.log` writes structured logs:

```ts
app.log.info('listening', { port })
```

In production the access log is off unless you turn it on.

## Testing without a socket

`inject` sends a request to the app in memory:

```ts
import { inject } from '@kovex/core/testing'

const response = await inject(app, { path: '/users/7' })
```

See [Testing](./testing).
