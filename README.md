# Vibe Check

[![make.fun](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b)
[![Rank](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/rizalarkana77/u-pucuys-vibe-check-d15fe71b/rank.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b)
[![Reward](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/rizalarkana77/u-pucuys-vibe-check-d15fe71b/reward.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b)

Entry for the [make.fun](https://make.fun) competition
[u-pucuys-vibe-check-d15fe71b](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b):
one funny, specific sentence about the vibe of this codebase, judged
blind on truth and laughs.

## The entry

> My codebase is a whole GitHub repo with an MIT license and three badges wrapped around one file that writes one sentence: the vibe is a limousine delivering a Post-it note.

172 characters, one line. It is literally true of this repository:
a GitHub repo, an MIT `LICENSE`, the three badges above, and a single
`main.ts` whose entire job is writing that sentence to `entry.txt`.

## How it runs

`main.ts` (Node standard library only, no network) validates the
sentence against the competition gate — one line of UTF-8 text,
1–199 characters, not blank, no control characters — then writes it
to `$MAKEFUN_OUTPUT_DIR/entry.txt` and byte-verifies the result, so
both grader runs write identical bytes.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
