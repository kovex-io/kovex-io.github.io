# Benchmarks

Every number here has a date, a machine and a method. The full record, including what was tried and not kept, is in the Kovex repository: [`docs/benchmarks.md`](https://github.com/kovex-io/kovex/blob/main/docs/benchmarks.md).

Kovex is not faster than raw `node:http` today. These are the measurements, not a claim.

## Environment

Apple M2 Pro, 10 cores, 16 GB, macOS 15.6.1. Node 22.18.0. Load generator autocannon 8.0.0 with 32 connections, on the same machine as the server. Production mode, access log off.

## Throughput

Date 2026-11-26, commit `45bd6ef`, three rounds, spread at or under 2.3 percent. One-minute load average 1.9 to 4.1.

| Server | GET req/s | POST req/s | CPU µs per GET | CPU µs per POST |
|---|---|---|---|---|
| Raw `node:http` | 76,900 | 65,400 | 12.92 | 15.28 |
| Kovex, built (`kovex build`) | 64,300 | 55,500 | 15.36 | 17.86 |

The gap is mostly Node's `writev` system call, which takes about half the request time in both servers. Kovex's own code is about 12 percent of request time. The causes of the remaining gap are still open.

## Memory

Date 2026-11-26, two runs, resident memory (RSS) after a forced collection.

| | Idle RSS | Loaded RSS after 10 s |
|---|---|---|
| Raw `node:http` | 51.7 to 52.0 MiB | 90.8 to 98.2 MiB |
| Kovex, built | 55.6 to 58.0 MiB | 103.2 to 115.3 MiB |
| Kovex, unbundled (`kovex dev`) | 84.7 to 86.3 MiB | 106.5 to 109.3 MiB |

Loaded memory varied by up to 12 MiB between two runs of one server, so growth under load is not yet compared.

## Plugins

Only these plugins have a measured cost:

- **Compression** on a 1.6 KB reply: GET throughput −53 percent, opt-in only.
- **Session** with a valid session cookie: GET throughput −21.3 percent (indicative, spread 9.2 percent).
- **Static**: 12,819 requests per second for a 931-byte file. Not comparable with a JSON route.

## Earlier figures

A correction in the Kovex repository records that the figures from 2026-11-14 and 2026-11-15 are invalid. A keep-alive limit answered `503` and the load generator counted those replies. Do not use figures from those dates.
