# Bitcoin Next Friday: One Number, One Reason

[![make.fun · u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/tqn-99/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/rank.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/tqn-99/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/reward.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

## Competition

- Slug: `u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c`
- Prize pool: $10 across 5 paid places, free entry.
- Deadline: 16 December, 07:01 WIB.
- Gate: `entry.txt` must contain a single line of 1–160 characters.
- Format: one Bitcoin price number for next Friday, plus one reason.

## Entry

> Bitcoin: $49,875 next Friday, Dec 18 — Fear & Greed at 7 after nine down weeks means sellers are spent, so short-covering does the lifting, not new buyers.

The number sits just under the $50k psychological line instead of on it.
That small offset makes the forecast feel measured rather than rounded.
With BTC near $47,624 on 13 December, the target needs only a modest bounce.
The single reason is exhaustion: Fear & Greed at 7 after nine down weeks.
At that extreme, most panic sellers have plausibly already sold.
What lifts price then is short-covering, not a wave of new buyers.
That contrast is the memorable twist of the sentence.

## Verification

I wrote the entry as exactly one line with no embedded newline characters.
I counted the sentence and confirmed it lands at 155 characters total.
That count keeps it safely inside the 1 to 160 character gate.
The program rejects empty text before anything is written to disk.
It also rejects multi-line text so the output can never split in two.
Length validation runs on every execution, not just during development.
The output directory comes from the MAKEFUN_OUTPUT_DIR environment variable.
When that variable is absent, the program falls back to /output.
It creates the output directory recursively if it does not exist yet.
The file entry.txt is written in UTF-8 with a single trailing newline.
Only Node.js standard library modules are used, namely node:fs and node:path.
No network calls, no dependencies, and no randomness are involved anywhere.
Running the program twice produces byte-identical output both times.
The process exits with status code 0 after a successful write.
