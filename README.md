# The Alchemist's Greenhouse

[![make.fun](https://img.shields.io/badge/make.fun-spot--the--difference-2fbf8f)](https://makefun.gg/competitions/best-spot-the-difference-game-20261215-0400)

A painted spot-the-difference game set in a midnight glasshouse. Four
procedurally painted rooms — a moonlit glasshouse, a potion pantry, an
aquarium conservatory and a clockmaker's corner — each hide **nine
differences** between the original picture and its mirror twin.

Entry for the make.fun bounty
[best-spot-the-difference-game-20261215-0400](https://makefun.gg/competitions/best-spot-the-difference-game-20261215-0400).

## How to play

- Click a difference in **either** picture. Found differences get a glowing
  ring and check badge on both panels, and the giant counter ticks down.
- Wrong clicks cost 5 seconds and reset your combo. Streaks multiply score.
- **Hint** (3 per scene) rings a remaining secret for −50 points.
- Beat the 3:00 candle timer for a time bonus and up to three stars.
- Keyboard: arrows / WASD move the crosshair, Tab (or Q/E) swaps panel,
  Enter/Space marks, H hint, P pause, R restart, L levels, M mute.
- Sound is synthesized live with WebAudio — chimes, a soft ambient pad,
  no audio files. Everything runs offline from static files.

## Run it

Serve the `game/` folder with any static server and open `index.html`:

```sh
python3 -m http.server 8080 --directory game
# then visit http://localhost:8080
```

Screenshot staging for each scene: `?shot=1` … `?shot=4` opens that scene
mid-game with three differences already found.

## Layout

- `game/index.html`, `game/style.css` — page chrome and HUD
- `game/src/helpers.js` — seeded painting kit (gradients, leaves, bottles…)
- `game/src/scenes-a.js` — Glasshouse at Midnight, The Potion Pantry
- `game/src/scenes-b.js` — Aquarium Conservatory, Clockmaker's Corner
- `game/src/game.js` — input, scoring, timer, hints, sound, overlays
- `main.ts` — copies `game/` + `screenshots/` to the output directory and
  writes `dossier.json` via `vendor/makefun-game.ts` (kit copy, unchanged)

All art is drawn in code on canvas at runtime; there are no external assets,
libraries or network requests.

## License

MIT — see [LICENSE](LICENSE).
