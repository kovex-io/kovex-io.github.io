# Plugins

A plugin is installed with `app.install(Plugin, config)`. Each one registers routes, interceptors, or both. Every plugin has its own import path, `@kovex/core/<name>`, so an app carries only the plugins it imports.

| Plugin | Import | What it does | Phase |
|---|---|---|---|
| `Health` | `@kovex/core/health` | Health endpoints for probes | setup |
| `SecurityHeaders` | `@kovex/core/security-headers` | Sets response security headers | security |
| `Cors` | `@kovex/core/cors` | Cross-origin rules | setup |
| `RateLimit` | `@kovex/core/rate-limit` | Limits requests per client | security |
| `Metrics` | `@kovex/core/metrics` | `/metrics` for scraping | setup, monitoring |
| `Auth` | `@kovex/core/auth` | API key and JWT strategies | security |
| `ContentNegotiation` | `@kovex/core/content-negotiation` | Reads the `Accept` header | negotiation |
| `Validation` | `@kovex/core/validation` | Checks params, query and body against schemas | validation |
| `Compression` | `@kovex/core/compression` | Compresses replies (opt-in) | fallback |
| `Docs` | `@kovex/core/docs` | Swagger UI and OpenAPI | routes only |
| `Cookies` | `@kovex/core/cookies` | Reads and sets cookies | setup |
| `Forms` | `@kovex/core/forms` | Form posts and file uploads | setup |
| `Session` | `@kovex/core/session` | Sessions and CSRF protection | setup, security |
| `Static` | `@kovex/core/static` | Serves files from a directory | fallback |

Phases run in this order: `setup`, `monitoring`, `security`, `negotiation`, `validation`, `call`, `fallback`.

## Notes

- **Validation is required for schema routes.** A route with a schema does not start without `Validation` installed.
- **Cost.** Only Compression, Session and Static have measured costs, in [Benchmarks](./benchmarks). Each other plugin adds one interceptor to the request path. The cost of those has not been measured.
- **Options.** Every plugin's options, defaults and error replies are in the Kovex repository: [`docs/plugins.md`](https://github.com/kovex-io/kovex/blob/main/docs/plugins.md). This page lists them, and the repository is the reference.

## Example

```ts
import { Kovex } from '@kovex/core'
import { Validation } from '@kovex/core/validation'
import { Cors } from '@kovex/core/cors'

const app = new Kovex()
app.install(Validation)
app.install(Cors)
```

The per-plugin options are not repeated here. Read the reference before you configure one, because some defaults are security decisions.
