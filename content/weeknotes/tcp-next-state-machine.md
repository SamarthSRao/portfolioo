---
week: "go / pgwire"
title: "pgwire transaction pooling in go (tcp_next)"
date: "2026-05-30"
summary: "Listening on :5433, caching backend startup handshakes, and multiplexing clients via ReadyForQuery status."
tags: ["go", "postgres", "pgwire"]
demo: "tcp-next"
---

[tcp_next](https://github.com/SamarthSRao/tcp_next) is a PostgreSQL wire-protocol (`pgwire`) proxy in Go modeled after PgBouncer's transaction pooling. It listens on `:5433` and pre-dials 10 TCP connections to PostgreSQL on `localhost:5432`.

## startup & pooling flow

- `SSLRequest` from a client is answered with `'N'` (TLS off), and `StartupMessage` parameters are parsed.
- A backend socket runs PostgreSQL startup/auth (`PGPASSWORD`, cleartext or MD5) **at most once**; subsequent clients receive the saved `AuthenticationOk`, `ParameterStatus`, `BackendKeyData`, and `ReadyForQuery` frames.
- For each simple query, the proxy checks out a backend socket, forwards the query, and streams responses back until `ReadyForQuery` (`'Z'`): status `'I'` (idle) returns the socket to the pool, while `'T'` or `'E'` keeps it pinned to that client's transaction.

Step through the transaction-pooling flow above to inspect `SSLRequest`, startup caching, and `ReadyForQuery` pinning.
