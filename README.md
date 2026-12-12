# MOONLEDGER - turn the moon before they strike: phase-scheduled deckbuilder with 240 cards (480 forms), 96 charms, 72 enemies, 9 bosses, 48 events, 3 keepers, 48 rooms

[![make.fun](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600.svg)](https://make.fun/c/best-roguelike-deckbuilder-game-20261211-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600/septiadini1996-sudo/moonledger-deckbuilder/rank.svg)](https://make.fun/c/best-roguelike-deckbuilder-game-20261211-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600/septiadini1996-sudo/moonledger-deckbuilder/reward.svg)](https://make.fun/c/best-roguelike-deckbuilder-game-20261211-1600)

Entry for the make.fun bounty [Make the best roguelike deckbuilder game](https://make.fun/c/best-roguelike-deckbuilder-game-20261211-1600).

**Every card you play turns the moon. Enemies strike on their phase.**

MOONLEDGER is a roguelike deckbuilder about a schedule you can read.
The phase track runs 1–6 above the arena; every card you play advances
the moon one phase (QUICK cards don't). Each enemy's intent is pinned
to a phase — `HIT 7 on PHASE 4`, `STEALS 6 on PHASE 6` — and the PLAN
banner does the arithmetic before you commit: which strikes your WARD
holds, which theft WANE foils, what you take if you end the turn now.
DELAY cards push a strike past phase 6, where it never lands. WANE
ticks damage every phase the moon turns. When the phase wraps past 6
back to 1, the ECLIPSE TURN lands: every WANE on an enemy bursts at
once for double, and your leftover WARD strikes the weakest enemy.
Cards played beside their partner family gain COMBO +2. Three floors,
48 rooms, a boss ends each floor, and the ledger closes with giant
numbers.

## The catalogue (counted from the code, verified by selftest)

240 cards (480 forms) · 96 charms · 72 enemies · 9 bosses · 48 events ·
24 tonics · 20 eclipses · 3 keepers · 48 rooms a run

- 8 card families × 30 cards (15 bases in plain and DEEP depths, each
  with a MOONLIT form earned at hearths and upgrades):
  WARDEN, WANE, TEMPO, MOON, THORN, TIDE, EMBER, LEDGER.
- 8 charm houses × 12 passive charms; 12 enemy species × 6 ranks;
  3 bosses per floor; 4 event kinds × 12 priced choices; 2 tonic
  shelves × 12; 20 eclipse difficulty steps; 3 keepers with different
  starting decks and energy.
- Branching map per floor (fight / elite / hearth / pedlar / event /
  chest / boss), card rewards labelled by plan ("STARTS A WANE
  PLAN"), a priced shop, hearth rest-or-upgrade, seeded runs,
  win/lose ledger.

## Play

```sh
node serve.ts          # then open http://localhost:8080
```

Click a card, then a target. Keys 1–9 play cards, E ends the turn,
arrow keys pick a target. No build step, no network, no dependencies:
plain ES modules and CSS under `game/`, one task per file.

## Verify

```sh
node -e "import('./game/src/engine/selftest-the-ledger.js').then(m => console.log(m.runSelftest()))"
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Selftest checks the catalogue counts, the 48-room map, same-seed
determinism, a full bot run that wins and seeds that lose, and the
cover frame's plan arithmetic (END TURN: you take 6).

## License

MIT — see [LICENSE](LICENSE). The vendored `vendor/makefun-game.ts`
is the make.fun kit library, copied unchanged.
