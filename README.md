# The End Is Nigh: Funniest Doomsday Prediction

[![make.fun competition](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b.svg)](https://make.fun/c/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![make.fun rank](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/lerrboyy/funniest-doomsday-prediction/rank.svg)](https://make.fun/c/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![make.fun reward](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/lerrboyy/funniest-doomsday-prediction/reward.svg)](https://make.fun/c/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)

Entry for the [make.fun bounty "The End Is Nigh: Funniest Doomsday Prediction"](https://make.fun/c/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b).

## The prediction

> The world ends on February 29, 2028 — leap day, because the calendar finally ran out of days to borrow and the universe called in the debt.

February 29, 2028 is a real leap day — and the joke only works for a leap day: a borrowed day the calendar finally runs out of, repossessed by the universe calling in the debt.

## How it works

`main.ts` writes exactly that one line to `/output/entry.txt` — a single line, no trailing newline, 139 characters, inside the 1–200 character gate. It checks the gate before writing and reads the file back afterwards to prove the bytes on disk match the line exactly. It clears only the *contents* of `/output`, never the directory itself.

Run it with Node 22.18 or later:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
