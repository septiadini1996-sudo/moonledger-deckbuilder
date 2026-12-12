# MOONLEDGER - turn the moon before they strike: phase-scheduled deckbuilder with 240 cards (480 forms), 96 charms, 72 enemies, 9 bosses, 48 events, 3 keepers, 48 rooms

[![make.fun](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600.svg)](https://make.fun/c/best-roguelike-deckbuilder-game-20261211-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600/septiadini1996-sudo/moonledger-deckbuilder/rank.svg)](https://make.fun/c/best-roguelike-deckbuilder-game-20261211-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600/septiadini1996-sudo/moonledger-deckbuilder/reward.svg)](https://make.fun/c/best-roguelike-deckbuilder-game-20261211-1600)

Entry for the make.fun bounty [Make the best roguelike deckbuilder game](https://make.fun/c/best-roguelike-deckbuilder-game-20261211-1600).

**Every card you play turns the moon. Enemies strike on their phase.**

The phase track runs 1–6; each card advances it one step (QUICK
cards don't). Enemy intents are pinned to a phase — `HIT 7 on
PHASE 4` — and the PLAN banner does the arithmetic first: what
your WARD holds, what WANE foils, what ending the turn costs.
DELAY pushes a strike past phase 6 so it never lands; WANE ticks
as the moon turns; wrapping past 6 triggers the ECLIPSE TURN,
bursting every WANE for double while leftover WARD strikes the
weakest foe. Partner families in hand grant COMBO +2. Three
floors, 48 rooms, a boss ends each floor, giant ledger numbers
close the run.

## The catalogue (counted from the code, verified by selftest)

240 cards (480 forms) · 96 charms · 72 enemies · 9 bosses · 48 events ·
24 tonics · 20 eclipses · 3 keepers · 48 rooms a run

- 8 families × 30 cards (15 bases, plain and DEEP, each with a
  MOONLIT form): WARDEN, WANE, TEMPO, MOON, THORN, TIDE, EMBER,
  LEDGER.
- 8 charm houses × 12; 12 species × 6 ranks; 3 bosses a floor;
  4 event kinds × 12; 2 tonic shelves × 12; 20 eclipses; 3 keepers.
- Branching map (fight / elite / hearth / pedlar / event / chest /
  boss), plan-labelled rewards, priced shop, seeded runs.

## Play

```sh
node serve.ts          # then open http://localhost:8080
```

Click a card, then a target. Keys 1–9 play, E ends the turn,
arrows pick a target. Plain ES modules and CSS, one task per file.

## Verify

```sh
node -e "import('./game/src/engine/selftest-the-ledger.js').then(m => console.log(m.runSelftest()))"
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Selftest checks catalogue counts, the 48-room map, same-seed
determinism, bot wins and losses, and cover plan arithmetic.

## License

MIT — see [LICENSE](LICENSE). The vendored `vendor/makefun-game.ts`
is the make.fun kit library, copied unchanged.
