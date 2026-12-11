# Rhythm Swing Pair Grid

Compare straight and swung timing on a grid and audition the pattern at a chosen tempo.

[Open the browser app](https://surfingcoder.com/apps/rhythm-swing-pair-grid/)

![Browser capture of the working app](docs/demo.webp)

Toggle the eight pattern hits, set the tempo and swing share, and audition a bar with either timing. The audio is synthesized locally with the Web Audio API.

## Run locally

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

Choose a preset for an offbeat, quarter-note, or full eighth-note pattern. Editing any hit switches the selector to Custom.

## Verify

Run `node --test` with Node.js 22 or newer.
