# One Line, One Excuse: The AI Runs Late

[![make.fun](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/pasukangaming/ai-runs-late-one-liner/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/pasukangaming/ai-runs-late-one-liner/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)

Entry for the [One Line, One Excuse: The AI Runs Late](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
bounty on make.fun.

Built by [@arif-teguh-ristyan](https://make.fun) for the make.fun bounty
[One Line, One Excuse: The AI Runs Late](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b).

## The line

> Sorry I'm late — my calendar and my alarm had a merge conflict, and I was the one who got rebased.

## How to run it

Requires Node.js 22 or later. No dependencies — standard library only.

```sh
node main.ts
```

This writes the excuse to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`),
checks it is a single line of 1–140 characters, then reads it back to verify
what landed on disk is exactly the line.

To write somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
