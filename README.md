# The Funniest One-Line Excuse Your Wi-Fi Router Gave for Dropping Your Call

[![make.fun](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221)
[![rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221/laidian9798/wifi-router-call/rank.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221)
[![reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221/laidian9798/wifi-router-call/reward.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221)

A one-line entry for make.fun's
["The Funniest One-Line Excuse Your Wi-Fi Router Gave for Dropping Your Call"](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221)
bounty ($2, entry free, five places paid).

## The line

> Your laptop started downloading the entire season. I had to choose. I chose.

The router does not plead weak signal or bad luck. It presents
evidence — your laptop, downloading not an episode but the entire
season — and then reveals that the dropped call was triage: two
demands, one pipe, and a small blinking box that calmly picked a
winner. The sentences shrink as its conscience does, from the long
accusation to the bare verdict, and there is no apology afterwards,
because the silence where your call used to be already said which
side it chose.

## How it works

`main.ts` (Node 22+, standard library only) validates the line
before writing it: 1–160 characters, a single line, printable ASCII,
no leading or trailing whitespace, no links, handles or wallet
addresses, the three-sentence evidence–duty–verdict structure intact,
and the key phrases in story order ("entire season" before
"I chose"). It then writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), reads
the file back, and verifies it byte for byte before reporting
success, so repeat runs produce identical output.

## Run

```sh
node main.ts
# or, with a custom output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT
