# BUILD A WORD — Golden Chain

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/bayusd/makefun-build-a-word-r3/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/bayusd/makefun-build-a-word-r3/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A bright English word game: drag across connected letters on a 6×6 grid to spell words, chase the jumping golden tile, and chain gold words for ×2 → ×3 → ×4 across 20 levels in 4 zones (Sunny Beach, Bamboo Forest, Sandy Canyon, Snow Peak) with a yellow owl mascot.

## How to play

- **Drag** across neighbouring letters (8 directions, diagonals included, never reuse a tile) and release to submit a word of 3–7 letters. Keyboard works too: type letters, Backspace undoes, Enter submits.
- Words score **length ×30** (3 letters = 90 … 7 letters = 210). Every word shows its Indonesian meaning, like `BEACH · pantai`.
- **Golden Chain:** a word through the ★ golden tile is a gold word — ×2, then ×3, then ×4 in a row. The golden tile jumps to a new tile after every gold word, and a plain word breaks the chain. The score chip shows the exact math, e.g. `+450 = SHELL 150 ×3 GOLDEN`.
- Words of **5+ letters add +2s** to the timer. Hit the word target before time runs out to win 1–3 stars.
- **HINT** lights up a hidden word (gold words first); **SHUFFLE** re-deals a solvable grid. Progress, stars, coins, missions, and daily rewards are saved in `localStorage`.

Built for the make.fun bounty "Build a Word Game People Want to Play" (`u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`).

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/game/` (the static game, no network needed), `out/screenshots/`, and `out/dossier.json`. Open `out/game/index.html` in a desktop browser to play — or just open `game/index.html` directly.

## Source layout

One clear job per file under `game/`:

- `index.html` — page shell and script order
- `style.css` — all styling for the 1280×720 stage
- `js/dictionary-en.js` — English words (3–7 letters) with Indonesian glosses, validation, base score
- `js/levels.js` — 20 levels in 4 zones: targets, timers, star thresholds
- `js/word-solver.js` — 8-direction solver proving which words a grid holds
- `js/grid-generator.js` — deterministic seeded grids that the solver verifies
- `js/golden-tile.js` — golden tile spawn and jump after gold words
- `js/golden-chain.js` — the ×2→×3→×4 chain multiplier and score breakdowns
- `js/scoring-combo.js` — length×30 scoring, combo streak, long-word +2s, submission validation
- `js/path-drag.js` — pointer/keyboard drag path input
- `js/audio-synth.js` — WebAudio synthesized sound, no assets
- `js/save-progress.js` — localStorage progress, missions, daily rewards, shop
- `js/mascot-owl.js` — code-drawn owl/fox mascots and icons
- `js/screen-title.js`, `js/screen-map.js`, `js/screen-play.js`, `js/screen-complete.js`, `js/screen-overlays.js` — the five screens and overlay panels
- `js/shot-staging.js` — deterministic screenshot states via `?shot=`
- `js/main.js` — boot, screen router, stage scaling, test hooks
