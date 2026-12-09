# Concepts

## Routes

Register a handler on a method and a path:

```ts
app.get('/users/:id', (ctx) => ({ id: ctx.params.id }))
```

A route pattern is made of whole segments: static text, `:name` (letters, digits and `_`, not starting with a digit), or a final `*`. Regex constraints (`:id(\\d+)`), optional parameters (`:id?`) and two parameters in one segment (`:a-:b`) are refused when the route is registered.

A returned value becomes a JSON reply.

## Routes with a schema

`route()` attaches a schema to a route. Schemas use `t` from `@kovex/core`, which is TypeBox:

```ts
import { route, t } from '@kovex/core'

const getUser = route({
  params: t.Object({ id: t.Integer({ minimum: 1 }) })
})
app.get('/users/:id', getUser, (ctx) => ({ id: ctx.params.id }))
```

Validation runs before your handler, through the `Validation` plugin. A bad request gets a `422` in `application/problem+json`, with the failing paths listed in `details`.

## Errors

A handler throws. An error entry says which status the exception becomes:

```ts
import { Kovex, HttpStatus, route, type ErrorEntry } from '@kovex/core'

class UserNotFound extends Error {}

const userNotFound: ErrorEntry = {
  status: HttpStatus.NotFound,
  when: UserNotFound,
  code: 'USER_NOT_FOUND'
}

app.get('/users/:id', route({ errors: [userNotFound] }), (ctx) => {
  throw new UserNotFound()
})
```

- An exception is matched with `instanceof`. The route's entries are tried first, then the app's.
- Anything not mapped is a `500`. In production a `5xx` never carries the exception's message.
- Error bodies are `application/problem+json` (RFC 9457) by default: `type`, `title`, `status`, `code`, `instance`, `detail`, and `details` when there are any.
- An app that wants its own error shape sets `errorBody` with a schema and a formatter.

## Build time

`kovex build` imports your real app. It reads the routes and schemas, generates validators, and bundles one file with esbuild. A generated artifact is only a faster path: when it is missing or does not apply, the generic path runs and gives the same answer.

## Dev loop

`kovex dev` keeps the process running. Route and controller changes hot-swap. Configuration or entry changes restart the process. Type errors are printed beside the server while you type. A bad edit does not take the server down.

## Controllers

Group routes in a class:

```ts
import { Controller, Get, Post, route, t, HttpStatus, type Ctx } from '@kovex/core'

const createUser = route({ body: t.Object({ name: t.String({ minLength: 1 }) }) })

@Controller('/users')
class UserController {
  @Get('/:id')
  async get(ctx: Ctx) {
    return { id: ctx.params.id }
  }

  @Post('/', createUser)
  async create(ctx: Ctx<typeof createUser>) {
    return ctx.reply(HttpStatus.Created, ctx.body)
  }
}
```

Register the class with `app.controllers([UserController])`. Decorators need a transform step: the controllers example runs with `node --import tsx`.

A route that declares a schema needs the `Validation` plugin installed. Without it, `listen()` refuses to start.
