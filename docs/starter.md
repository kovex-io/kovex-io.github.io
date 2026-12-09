# Starter app

[`kovex-starter`](https://github.com/kovex-io/kovex-starter) is a small Kovex app you can copy. Click **Use this template** on GitHub, or clone it.

It has one schema, one typed error, OpenAPI docs and a Dockerfile:

```sh
pnpm install
pnpm dev          # http://127.0.0.1:3000, reloads when you save
pnpm test         # tests use inject, so no port is opened
pnpm build        # one bundled file in dist/
docker build -t notes . && docker run -p 3000:3000 notes
```

Send an empty title and the app refuses it before your handler runs:

```sh
curl -X POST localhost:3000/notes -H 'content-type: application/json' -d '{"title":""}'
```

```json
{
  "type": "about:blank",
  "title": "Unprocessable Content",
  "status": 422,
  "code": "VALIDATION_FAILED",
  "instance": "/notes",
  "detail": "Request validation failed",
  "details": [{ "in": "body", "path": "/title", "message": "must not have fewer than 1 characters" }]
}
```

The whole app is `src/app.ts`. Open http://127.0.0.1:3000/docs in development for Swagger UI.
