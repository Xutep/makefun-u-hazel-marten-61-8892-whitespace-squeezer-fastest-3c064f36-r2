# Whitespace Squeezer

A fast Node.js normalizer that collapses runs of ASCII spaces and tabs within each line while preserving all other bytes and line endings.

## Run

Run with Node 22:

```sh
node main.ts
```

By default, it reads the `.in` file from `/input` and writes the matching `.out` file to `/output`. Set `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` to use different directories.

## Algorithm

The program compacts the input Buffer in place with a single byte pass.
A three-state machine tracks line start, content, and a pending blank run.
It writes one space for an interior run, and drops runs at line boundaries.
All other bytes and LF characters are copied unchanged.

[![make.fun competition](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![make.fun rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/Xutep/makefun-u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36-r2/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![make.fun reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/Xutep/makefun-u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36-r2/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

Verified byte-identical on all six public examples, twice, plus the empty-file case.
