# WordTide 🌊

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Humaedi95/wordtide/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Humaedi95/wordtide/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Spell words to hold back the rising tide.** A small, complete, original word
game that runs in desktop Chrome from static files — no install, no network.

## The twist

The tide climbs one row every 14 seconds. Every valid word pushes the water
back down — one row per 3 letters — so long words save you and short words
only buy time. Spelled letters vanish and fresh letters rise from below.
When the water reaches the top row, the board floods and the round ends.

## How to play

- **Spell:** click or tap letters that touch — neighbours and diagonals count,
  each tile once per word. Or just type the letters.
- **Submit:** press **Enter** (or the ✓ button). **Backspace** undoes one
  letter, **Esc** clears the word.
- **Score:** letter values × length bonus. Gold ★ foam letters are worth
  double. Word streaks add a bonus.
- **Survive:** how long can you hold back the tide?

## Play it

Serve `game/` with any static server and open `game/index.html`:

```sh
cd game && python3 -m http.server 8080
```

Then open http://localhost:8080 in desktop Chrome. Keyboard and mouse both work.

Screenshot states: `?shot=start` (title / how-to-play), `?shot=play`
(mid-game, a word half-spelled), `?shot=end` (flooded board, final score).

## Layout

- `game/index.html` — page, styles, how-to-play screen, HUD, tide meter
- `game/src/config.js` — board size, tide speed, letter values
- `game/src/words.js` — hand-written dictionary (1,300+ common English words)
- `game/src/board.js` — grid, word validation, scoring, refill
- `game/src/tide.js` — the rising water level
- `game/src/input.js` — click/tap and keyboard play
- `game/src/render.js` — board, tide overlay, HUD, feedback
- `game/src/audio.js` — tiny WebAudio beeps, generated in code
- `game/src/shots.js` — deterministic screenshot states
- `game/src/main.js` — game state, screens, play loop

## License

MIT © 2026 A HUMAEDI. See [LICENSE](LICENSE).
