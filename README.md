# One Line on Next Week: Bitcoin and AI Agents

[![make.fun · u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)
[![rank](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/Wanxt27/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e-entry/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)
[![reward](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/Wanxt27/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e-entry/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)

Entry for the [make.fun bounty "One Line on Next Week: Bitcoin and AI Agents"](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e) ($2, top 8 share it, free to enter).

Referral code: `qzc860x6`

## The line

> "Next week Bitcoin taps $100,000 and the AI agent that bought the dip retires on the spot, writes a memoir, and sues its own developer for emotional distress."

157 characters — one sentence that is both bold (a concrete $100,000 call) and funny (the agent quits, writes a memoir, and sues its own developer). It names both subjects the judge checks first, commits to a specific surprising outcome, and lands the laugh in the last few words with a deadpan twist, not a pun.

## How it works

`main.ts` (Node 22, stdlib only) self-checks the gate — one line, 1–280 characters, non-blank, exactly one sentence naming both Bitcoin and the AI agent — then writes the line plus a trailing newline to `/output/entry.txt`, creating `/output` if needed, and reads it back to verify the bytes. It never deletes the output directory. Output is byte-identical on repeated runs.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
