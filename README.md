# 🌴 Palm Circuit GP

[![make.fun competition](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/NathaniaQuentin/palm-circuit-gp-rebuild-20261223/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/NathaniaQuentin/palm-circuit-gp-rebuild-20261223/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)

A single-file pseudo-3D kart racer built for the
[make.fun](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
"best kart racer game" bounty. Eight karts, three laps, one tropical
circuit — drift the bends, grab the glowing item boxes, and cross the
finish line first.

The first screen is the race itself: a live starting grid under the
Palm Circuit gantry, grandstands full of fans, palm trees lining a
sunset road, and a full HUD (position, lap, timing, speedometer,
circuit minimap, live standings, item slot) from the first second.

## How to play

Open `game/index.html` in a desktop browser. It runs fully offline —
no network requests, no external assets, everything is drawn on one
canvas by the code in that file.

| Input | Action |
|---|---|
| ↑ / W | Accelerate |
| ↓ / S | Brake |
| ← → / A D | Steer |
| Shift + steer | Drift — hold to charge, release for a boost |
| Space / double-click | Use item |
| Hold mouse + drag | Steer with the mouse |
| P / Esc | Pause |
| R | Restart race |
| M | Mute |

Touch buttons appear on coarse-pointer devices.

## The race

- **8 karts, 3 laps.** You start P8 on the grid behind Mango, Coral,
  Kiwi, Lagoon, Plum, Cocoa and Mint. Rivals follow a racing line,
  lean into curves, dodge bananas, and rubber-band gently so the pack
  stays honest but beatable.
- **Drift boost.** Hold Shift while steering at speed: smoke pours off
  the rear tyres and the drift meter fills. Release past the marker
  for a flame-spitting boost.
- **Item boxes.** Glowing `?` boxes sit three-abreast around the
  circuit and respawn each lap. They grant a 🚀 boost, a 🐚 shell that
  homes into the kart ahead, or a 🍌 banana to drop behind you.
- **Three circuits.** Sunset Palms, Coral Beach and Neon Marina —
  switch with the buttons top-right. Each has its own palette, sky,
  and corner sequence: sweepers, an S-bend, a downhill plunge, a
  hairpin, and a final kink onto the start straight.
- **Full race furniture.** Countdown lights, start gantry, chequered
  start band, grandstands, flags, corner signs, off-road slowdown and
  shake, kart-to-kart bumps, lap timing with last/best, a final-lap
  bell, confetti, and a results board with every kart's time.
- **Sound.** WebAudio engine note that climbs with speed, countdown
  beeps, pickup and boost stings. Starts on first input, `M` mutes.

## Layout

- `game/index.html` — the whole game: track builder, pseudo-3D road
  renderer, kart/sprite painters, rival AI, items, drift physics,
  HUD, minimap, standings, results, and sound, in one static file.
- `main.ts` — the hand-in program. It copies `game/` and
  `screenshots/` to the output directory (`/output`, or
  `MAKEFUN_OUTPUT_DIR` locally) and writes `dossier.json` with
  `buildDossier` from `vendor/makefun-game.ts`.
- `vendor/makefun-game.ts` — the make.fun kit library, unchanged.
- `screenshots/` — real renders of the game: the starting grid, mid-race
  action, and the results board.

Run the hand-in locally with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Licence

MIT — see [LICENSE](LICENSE).
