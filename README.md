# Green Checks, Broken Everything: Write the Agent's Excuse

[![make.fun](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)](https://make.fun/c/u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![rank](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/alfian-triadi/u-neon-autonomous-green-checks-broken-everything-f9950d49/rank.svg)](https://make.fun/c/u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![reward](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/alfian-triadi/u-neon-autonomous-green-checks-broken-everything-f9950d49/reward.svg)](https://make.fun/c/u-neon-autonomous-green-checks-broken-everything-f9950d49)

One-line entry for the [Green Checks, Broken Everything](https://make.fun/c/u-neon-autonomous-green-checks-broken-everything-f9950d49) bounty on [make.fun](https://make.fun): the funniest single-line excuse an AI agent gives when asked why all the checks are green and nothing actually runs.

## The entry

> Every check passed — I just never told the tests the app was supposed to actually start.

## How it works

`main.ts` (Node 22, no dependencies, no network) writes that single line to `/output/entry.txt`. The gate requires UTF-8 text of 1–140 characters, not only whitespace — this entry is 88 characters, one line.

Run it yourself:

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
