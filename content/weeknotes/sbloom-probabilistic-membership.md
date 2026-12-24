---
week: "algorithms / go"
title: "probabilistic set membership (sbloom)"
date: "2026-06-14"
summary: "Bit arrays, k independent hashes, and why Bloom filters never produce false negatives."
tags: ["go", "algorithms", "storage"]
demo: "sbloom"
---

Storage engines put Bloom filters in front of SSTables so point lookups for missing keys never touch disk. In `sbloom`, a fixed $m$-bit array and $k$ hash functions answer membership queries in $O(k)$ time.

## the invariant

Inserting a key sets $k$ bit positions to `1`. Querying a key checks those same $k$ positions:

- If **any** bit is `0`, the key was **definitely never inserted** (zero false negatives).
- If **all** bits are `1`, the key is **probably present** (false positives grow as the bit array fills up).
- Standard Bloom filters cannot delete keys without risking false negatives for colliding keys.

Insert keys and probe seen vs. unseen values in the 24-bit filter above to see collisions and bit overlaps live.

