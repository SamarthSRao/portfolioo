---
week: "go / storage"
title: "writing a write-ahead log in go (wal-kv)"
date: "2026-07-12"
summary: "Append-only log framing, CRC32 checksums, mutex serialization, and fsync durability in Wal-Kv."
tags: ["go", "storage", "wal"]
demo: "wal-kv"
---

Every storage engine eventually needs a way to survive a power loss mid-write. In [Wal-Kv](https://github.com/SamarthSRao/Wal-Kv), I kept the design down to the bare essentials: an append-only log file guarded by a mutex, a `CRC32` checksum per record, and an `fsync` on every append.

## why append-only + crc32

Random in-place updates can leave a page half-written on crash. Appending fixed-header frames ensures old state stays untouched while new mutations land at the tail. On startup, replay scans records sequentially from offset 0:

- If a frame's `CRC32` matches its payload, apply `SET` or `DEL` to the in-memory map.
- If a checksum fails (for example a torn tail write), replay stops cleanly before applying corrupt bytes.

```go
// serialize concurrent writers and flush to disk
mu.Lock()
defer mu.Unlock()
frame := encodeFrame(op, key, val, crc32.ChecksumIEEE(payload))
_, _ = file.Write(frame)
_ = file.Sync()
```

Use the interactive widget above to append `SET`/`DEL` frames, flip a bit to simulate a torn write, and watch replay halt at the corrupted LSN.

