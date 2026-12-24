---
week: "networking"
title: "userspace tcp state machine (tcp_next)"
date: "2026-05-30"
summary: "Stepping through the 3-way handshake, sequence/ack arithmetic, and half-close states."
tags: ["networking", "protocols", "systems"]
demo: "tcp-next"
---

Building `tcp_next` was an exercise in making TCP's state transitions explicit: instead of treating a socket as an opaque stream, every state transition is driven by sequence numbers (`seq`), acknowledgments (`ack`), and control flags (`SYN`, `ACK`, `PSH`, `FIN`).

## handshake to teardown

- `SYN` consumes 1 virtual sequence number, so `SYN-ACK` acknowledges `client_seq + 1`.
- Data segments advance `seq` by payload length (`len`), letting both sides detect gaps or out-of-order frames.
- `FIN` initiates a half-close so one side can finish flushing while still reading the peer's remaining bytes.

Step through the state machine above to inspect each transition and header exchange.

