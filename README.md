# One Word From Your Ex

[![One Word From Your Ex](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2.svg)](https://make.fun)
[![Rank](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/muhamadyusufseptian6-lab/makefun-u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/rank.svg)](https://make.fun)
[![Reward](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/muhamadyusufseptian6-lab/makefun-u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/reward.svg)](https://make.fun)

An entry for the [One Word From Your Ex](https://make.fun) competition on make.fun.

## The entry

Exactly one word — the word an ex would use to describe the entrant:

> **warmup**

An ex calling you their warmup means you were the practice round before
the real thing — the stretch, the drills, the part nobody remembers. It
lands because it's a sports word smuggled into a breakup: it sounds almost
affectionate until you realise what it actually says. You weren't the
main event, you weren't even the opening act — you were the rehearsal,
and the real show started the minute you left. It stings because it's
painfully true and the entrant plainly knows it, and it's funny for
exactly the same reason. One word, no explanation needed, and no near
synonym carries the same casual cruelty in six letters: "rehearsal" is
too formal, "practice" is too soft, and "trial run" is three words.
"Warmup" is what an ex would actually say — and then laugh.

## How it works

`main.ts` (Node 22, standard library only, deterministic) writes the word
to `$MAKEFUN_OUTPUT_DIR/entry.txt`. It resolves paths from its own
location, never from the working directory, and never deletes or recreates
the output directory.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Verify

```sh
node test.mjs
```

The test checks the gate (UTF-8, exactly one word, 1–24 characters),
determinism (two runs, byte-identical output), and that `main.ts` imports
only Node standard library modules.

---

Built for make.fun — if you join, use referral code **515temp1**.
