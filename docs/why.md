# Why Kovex

Kovex is a backend framework for Node written in TypeScript. It has three goals, in this order when they conflict: a pleasant developer experience, speed, and a small footprint.

## What it does differently

**Checks at build time.** Routes and schemas are read by `kovex build`, which generates the validators and bundles one file. A request that breaks a schema gets a `422` with the failing paths before your handler runs. A missing generated artifact falls back to the generic path and gives the same answer.

**A live dev loop.** `kovex dev` reloads route and controller changes while the server keeps running. Type errors are printed beside the server while you edit.

**Small by default.** The core has one runtime dependency, TypeBox. Each plugin has its own import, so an app pays only for the plugins it uses.

## What it does not do yet

- **Speed.** The built app serves fewer requests per second than raw `node:http`. The numbers and how they were taken are on [Benchmarks](./benchmarks).
- **Stability.** Kovex is pre-alpha. The API can change between 0.x releases.
- **Plugin coverage.** Most plugins have no measured cost yet.

## Who it is for

- Node developers who want validation and OpenAPI without writing both by hand.
- Teams that deploy a single bundled file and want the dev and production behaviour to match.
- People who would rather read a small framework than a large one.

If you need a framework with years of production use, a large plugin ecosystem, or the fastest raw throughput, use one of those today. Kovex is for trying out the approach now and telling us where it fails.

## Next

- [Getting started](./getting-started) runs an app in about five minutes.
- [Starter app](./starter) is a copyable project with validation, errors, OpenAPI and Docker.
