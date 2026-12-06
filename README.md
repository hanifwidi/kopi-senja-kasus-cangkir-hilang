# Sunset Coffee: The Case of the Missing Cup

[![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/hanifwidi/kopi-senja-kasus-cangkir-hilang/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/hanifwidi/kopi-senja-kasus-cangkir-hilang/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

An English-language point-and-click detective game, one fully hand-painted
SVG scene: Pakde's coffee stall at an Indonesian night market at sunset.
Raka, the young detective, must find Pakde's missing coffee cup before the
market closes.

## How to play

1. **Pet Oren the cat** twice — he knows something, and will point toward the sugar jar.
2. **Open the sugar jar** — inside it hides the Brass Key.
3. **Select the key in your bag** (or press `K`), then **click the locked wooden drawer** — inside
   is the Secret Letter.
4. **Click the letter in your bag** (or press `L`, or click the open drawer) — case solved!

You can also click **Pakde** or the **empty saucer (`?`)** for extra clues.
Click a hotspot or press `1` / `2` / `3`. `K` selects the key, `L` reads the letter, `R` restarts,
`M` toggles sound, `Esc` cancels the selected bag item. All sounds are synthesized with
WebAudio — no audio files, no network requests.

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

## Screenshots

`?shot=cover|start|clue|play|end` (with `&seed=1`) stages a set-up scene for
screenshots. `?selftest=1` plays the whole game through the real action
functions and writes the result into `#selftest` and the document title.
