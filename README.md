# Puma France — Video Pitch (Remotion)

The full **2:39 investment-pitch film** for the Puma France marketing project,
built entirely in code with [Remotion](https://www.remotion.dev/). Every scene
from the plan is animated: kinetic typography, count-up data viz, a proportional
budget breakdown, art-directed media frames, and a tagline close — all in Puma's
"Go Wild" language (near-black canvas, Puma red, heavy Archivo Black type).

Format: **1920×1080, 30 fps, H.264 MP4**.

## Quick start

```bash
npm install
npm run dev      # Remotion Studio — preview & scrub every scene
npm run render   # exports the full film → out/puma-pitch.mp4
npm run still -- --frame=300   # single frame sanity check
```

Render one scene at a time (faster while iterating):

```bash
npm run render:scene -- Scene3Benefits out/scene3.mp4
# compositions: Scene1Problem Scene2Initiative Scene3Benefits Scene4Budget Scene5Closing
```

## Scenes (from Puma_VideoPitch_Plan.pdf)

| # | Scene | Length | What's on screen |
|---|---|---|---|
| 1 | The Problem | ~25s | `#3 worldwide`, Gen Z gap, competitor battlefield |
| 2 | The Initiative | ~45s | 3 levers: Paris Drop / Run Club / Take-Back |
| 3 | The Benefits | ~55s | Business · Consumer · Planet data viz (+€12M, DTC 27→50%, 250k members, etc.) |
| 4 | Budget Ask | 20s | €8M split + break-even + brand value |
| 5 | Closing | ~16s | Montage → PUMA wordmark → tagline |

## Adding real Puma imagery (the drop-in pipeline)

The film ships with **art-directed placeholders** for every shot the plan calls
for. To use a real asset (from `puma.com/press`, YouTube @PUMA, or Unsplash):

1. Save the file in `public/media/` (e.g. `public/media/drop.jpg`).
2. In `src/media.ts`, set that slot's `src` to the filename:
   ```ts
   drop: { id: "drop", label: "...", source: "...", src: "drop.jpg", tone: "red" },
   ```
   The `<ImageSlot>` automatically swaps to the photo with a Ken Burns move.

`src/media.ts` lists all 12 slots with their description + suggested source.

## Adding YOUR voiceover (required by the brief)

The brief penalizes fully-AI videos — your own recorded voice must be present.

1. Record to `docs/voiceover-script.md` (full script + timecodes provided).
2. Save as `public/voiceover.mp3` (and optionally `public/music.mp3`).
3. In `src/PumaPitch.tsx`, add `Audio, staticFile` to the import and uncomment the
   two `<Audio>` lines.
4. Scrub in `npm run dev` and tune the per-beat frame numbers in each scene file
   so each number/word lands on the voiceover.

## Project structure

```
src/
  theme.ts            colors, scene timings, budget data
  media.ts            image-slot manifest (the content list)
  fonts.ts            self-hosted Archivo / Archivo Black (offline-safe)
  Root.tsx            registers PumaPitch + each scene
  PumaPitch.tsx       master timeline (TransitionSeries crossfades)
  scenes/             Scene1Problem … Scene5Closing
  components/         Background, Type, Charts, ImageSlot, Budget*, Layout, Beat
public/
  fonts/              self-hosted woff2
  media/              ← drop Puma photos/footage here
```

## Notes

- Fonts are **self-hosted** so rendering needs no network.
- Film grain is a single cached SVG tile (keeps renders ~10 min, not 25+).
- For final delivery, replace the type wordmark with Puma's licensed logo if you
  have rights, and swap placeholders for real press assets.
