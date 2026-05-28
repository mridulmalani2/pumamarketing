# Puma France — Scene 4: Budget & Investment Ask (Remotion)

The 20-second "Budget & Investment Ask" segment (2:05–2:25) of the Puma France
video pitch, built with [Remotion](https://www.remotion.dev/) so the numbers and
typography are animated in code and re-render instantly when figures or voiceover
timing change.

Format: **1920×1080, 30 fps, H.264 MP4, 600 frames = 20 s** — matches the brief.

## Quick start

```bash
npm install
npm run dev        # opens Remotion Studio to preview/scrub
npm run render     # exports out/scene4-budget.mp4
npm run still      # exports a single PNG frame (fast sanity check)
```

## What's on screen (from Puma_VideoPitch_Plan.pdf)

| Voiceover beat | On screen | Frame start (30fps) |
|---|---|---|
| "€8M over 18 months, three areas" | `€8M TOTAL ASK` count-up + bar | 0 |
| "3.5M capsule drop" | Drop & Collection row + red bar segment | 120 (4s) |
| "2.5M Run Club" | Run Club row + white bar segment | 240 (8s) |
| "2M Take-Back" | Take-Back row + grey bar segment | 330 (11s) |
| "Break-even 24 months" | `24 MONTHS · Break-even` | 420 (14s) |
| "+20M brand value Y3" | `+€20M · Brand value · Year 3` | 470 (15.7s) |

## Editing

- **Numbers / labels:** `src/theme.ts` (`BUDGET` array is the single source of truth — the bar, rows, and total all derive from it).
- **Timing to your voiceover:** `src/Scene4Budget.tsx` → `ROW_STARTS`, `BREAKEVEN`, `BRANDVALUE` (frame numbers @ 30 fps; seconds × 30).
- **Brand colors / fonts:** `src/theme.ts` (`COLORS`) and `src/fonts.ts`.

## Adding YOUR voiceover (required by the brief)

The brief penalizes fully-AI videos — your own recorded voice must be in the final
deliverable. To add it to this scene:

1. Record the Scene 4 lines and save as `public/voiceover.mp3`
   (optionally `public/music.mp3` for a low background bed).
2. In `src/Scene4Budget.tsx`, add `Audio, staticFile` to the `remotion` import and
   uncomment the `<Audio>` lines near the bottom.
3. Scrub in `npm run dev` and nudge `ROW_STARTS` / `BREAKEVEN` / `BRANDVALUE` so each
   number lands exactly as you say it.

## Notes

- Fonts (Archivo + Archivo Black) are **self-hosted** in `public/fonts/` so renders
  need no network. Replace with Puma's licensed brand font for final delivery if you
  have it.
- This is one scene. Render the other scenes as their own compositions (or `<Sequence>`s)
  and concatenate, or drop `scene4-budget.mp4` onto your main timeline in your editor.
