# MOONLEDGER - turn the moon before they strike: 240 cards (960 forms), 96 charms (192), 72 enemies (144), 9 bosses (54), 48 events (96), 3 keepers, 48 rooms

[![make.fun](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600.svg)](https://make.fun/c/best-roguelike-deckbuilder-game-20261211-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600/septiadini1996-sudo/moonledger-deckbuilder/rank.svg)](https://make.fun/c/best-roguelike-deckbuilder-game-20261211-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600/septiadini1996-sudo/moonledger-deckbuilder/reward.svg)](https://make.fun/c/best-roguelike-deckbuilder-game-20261211-1600)

**Every card you play turns the moon. Enemies strike on their phase.**

Cards advance the phase track 1–6 (QUICK cards don't). Intents
pin to a phase — `HIT 7 on PHASE 4` — and the PLAN banner does
the arithmetic first. DELAY pushes strikes past 6; WANE ticks as
the moon turns; wrapping past 6 triggers the ECLIPSE TURN: WANE
bursts double, leftover WARD strikes. Partner families grant
COMBO +2. Three floors, 48 rooms, a boss ends each floor.

## The catalogue (counted from the code, verified by selftest)

240 cards/960 forms · 96 charms/192 · 72 enemies/144 · 9 bosses/54 ·
48 events/96 · 24 tonics · 20 eclipses · 3 keepers · 48 rooms a run.
ECLIPSE forms enter the pools on eclipse runs: stronger cards, charms
and events, phase-shifted enemies, bosses in six phase forms.

- 8 families × 30 cards: WARDEN, WANE, TEMPO, MOON, THORN, TIDE,
  EMBER, LEDGER. 8 charm houses × 12; 12 species × 6 ranks.
- Branching map, plan-labelled rewards, priced shop, seeded runs.

## Play

```sh
node serve.ts          # then open http://localhost:8080
```

Click a card, then a target. Keys 1–9 play, E ends the turn.

## Verify

```sh
node -e "import('./game/src/engine/selftest-the-ledger.js').then(m => console.log(m.runSelftest()))"
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Selftest: catalogue, map, determinism, bot win/loss, cover math.

## License

MIT — see [LICENSE](LICENSE). The vendored `vendor/makefun-game.ts`
is the make.fun kit library, copied unchanged.
