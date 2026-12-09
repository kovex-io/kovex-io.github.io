# Deployment

Deploy the output of `kovex build`. It is one file, and production runs that file.

## Build

```sh
pnpm exec kovex build src/app.ts --out dist
node dist/server.mjs
```

## Docker

The Dockerfile builds in one stage and runs in another, so the final image holds only the bundle. The Kovex repository has a working example at [`examples/docker/Dockerfile`](https://github.com/kovex-io/kovex/blob/main/examples/docker/Dockerfile).

## Binding

Kovex listens on `127.0.0.1` by default. In a container that address cannot be reached from outside, so set `HOST=0.0.0.0`. Kovex logs one warning if it detects a container or Kubernetes and still listens on loopback.

## Configuration

`defineConfig` reads environment variables through a schema. Values are converted to the schema's types, defaults apply, and every failing key is reported at once:

```ts
import { defineConfig, ConfigError, t } from '@kovex/core'

const config = defineConfig(
  t.Object({ PORT: t.Integer({ default: 3000 }), DATABASE_URL: t.String() }),
  process.env
)
```

Catch `ConfigError` at start-up and exit with a clear message.

## Metrics

`Metrics` serves `/metrics` on the app's own listener. Protect it with `Auth` so the scraper sends a credential, or with a network rule that lets only the scraper reach the path. `RateLimit` counts scrapes, so give the scraper a budget above its scrape rate.

## Memory and throughput

The numbers and their conditions are on [Benchmarks](./benchmarks). Kovex's resident memory at idle is higher than raw `node:http` in the measurements there.

## Stopping

Kovex closes gracefully on `SIGTERM` and `SIGINT` by default, so in-flight requests finish before the process exits.
