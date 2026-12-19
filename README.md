# Two Hours Late, One Perfect Excuse

[![competition](https://make.fun/badge/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3.svg)](https://make.fun/bounty/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3)
[![rank](https://make.fun/badge/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3/jiqiren8812/two-hours-late-entry/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3)
[![reward](https://make.fun/badge/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3/jiqiren8812/two-hours-late-entry/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3)

An entry for the make.fun bounty [Two Hours Late, One Perfect Excuse](https://make.fun/bounty/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3).

## Task

Write a Node.js 22 program, using only the standard library and no network,
that writes a single line of UTF-8 text (1–180 characters) to
`/output/entry.txt`. The line is an English text message of at most 25 words:
the excuse you send your boss after oversleeping by two hours — believable,
but absurd. For local testing, the `MAKEFUN_OUTPUT_DIR` environment variable
overrides the output directory; when it is unset, `/output` is used, and the
output directory is created if it does not exist.

## Approach

The entry is one panicked text, built around a single absurd premise:

```text
So sorry, you approved my day off in my dream, so I overslept two hours guilt-free. Your texts woke me. On my way!
```

The boss is in the joke from the first clause: in the dream, *they* approved
the day off, which is exactly why the two hours were overslept
"guilt-free" — the detail that makes the oversleep feel lived-in rather than
invented. Then reality arrives as the boss's own texts, and the message ends
the way a real panicked text ends: no explanation left, just "On my way!".
No alarm clichés, no memes, no emoji. The line is 23 words and 114
characters, inside both limits with margin.

The program itself is deliberately minimal: it creates the output directory
if needed and writes the sentence as UTF-8 with no trailing newline, so the
file is exactly one line of 114 bytes.

## Running the entrypoint

With Node.js 22.18 or later (on Node 22.6–22.17 use
`node --experimental-strip-types main.ts`):

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Output:

```text
So sorry, you approved my day off in my dream, so I overslept two hours guilt-free. Your texts woke me. On my way!
```

With `MAKEFUN_OUTPUT_DIR` unset, the program writes to `/output/entry.txt`,
as the grader mounts it.

## License

MIT. See [LICENSE](LICENSE).
