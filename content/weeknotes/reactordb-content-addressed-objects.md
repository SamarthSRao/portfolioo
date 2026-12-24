---
week: "go / storage"
title: "content-addressed object storage (reactordb)"
date: "2026-06-28"
summary: "How Git-style content addressing, deterministic hashing, and object directories work in reactorDb."
tags: ["go", "storage", "internals"]
demo: "reactordb"
---

[reactorDb](https://github.com/SamarthSRao/reactorDb) explores a Git-style content-addressed object store in Go: instead of naming files by path, every blob is addressed by the hash of its header and payload.

## content addressing & deduplication

When you store the exact same payload twice, the computed digest is identical. Splitting the first two hex characters as a fan-out directory (`objects/ab/cdef...`) avoids putting tens of thousands of entries into a single filesystem directory, and guarantees automatic deduplication across snapshots.

- Immutable blobs mean readers never race with partial overwrites.
- Identical payloads collapse to a single object on disk.
- Trees and refs can compose blobs into higher-level snapshots and packfiles.

Try hashing identical and distinct payloads in the interactive demo above to observe object paths and deduplication.

