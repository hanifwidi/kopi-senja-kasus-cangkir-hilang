# Sunset Coffee: The Case of the Missing Cup

[![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/hanifwidi/kopi-senja-kasus-cangkir-hilang/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/hanifwidi/kopi-senja-kasus-cangkir-hilang/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A cozy English-language point-and-click detective game painted in a single inline SVG scene:
Pakde's Sunset Coffee stall at an Indonesian night market. Raka the young detective must
gather clues, win over Oren the cat with warm milk, unlock a mysterious wooden drawer,
read the wax-sealed letter, and deduce who borrowed Pakde's lucky coffee cup before closing time.

## How to play

1. **Investigate the stall** — inspect the **empty saucer (`?`)** for cinnamon dust, check the
   **menu board**, and talk to **Pakde** or **Raka** for leads.
2. **Win over Oren the cat** — grab the **Warm Milk** pitcher from the counter, select it in
   your Detective Bag (or press `W`), and serve it to **Oren**. Once fed, Oren points straight
   at the Sugar Jar.
3. **Unlock the wooden drawer** — open the **Sugar Jar** to find the **Brass Key**, select it
   in your bag (or press `K`), and unlock the **Wooden Drawer** to uncover a wax-sealed letter.
4. **Crack the case** — click **Letter** in your bag (or press `L`) to read the wax-sealed note
   and make your final detective deduction!

Click any object in the stall (9 interactive spots), or press `1`–`5` for primary hotspots,
`W` warm milk, `K` brass key, `L` secret letter, `H` hotspot hints, `R` restart, `M` sound,
`Esc` close letter / cancel selection. All 10 sound effects are synthesized offline with
WebAudio — no audio files, no external libraries, no network requests.

## Running

```sh
node serve.ts
```

Then open http://localhost:8080.

## Build

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The output lands in `out/`: `game/`, `screenshots/`, and `dossier.json`.

## Screenshots & Self-Test

`?shot=cover|start|letter|play|end` (with `&seed=1`) stages deterministic gameplay frames
through the real state functions. `?selftest=1` plays the full puzzle chain and edge cases,
writing `SELFTEST:PASS` into `#selftest` and the document title.
