// ============================================================================
// MEDIA MANIFEST — every visual slot the pitch plan calls for.
//
// HOW TO ADD A REAL PUMA ASSET:
//   1. Drop the file in  public/media/  (e.g. public/media/paris-drop.jpg)
//   2. Set `src` below to that filename (e.g. src: "paris-drop.jpg")
//   The <ImageSlot> renders an art-directed placeholder until `src` is set,
//   then swaps to the real photo with a Ken Burns move automatically.
//
// Sources (from the plan): puma.com/press · YouTube @PUMA · Unsplash (CC0)
// ============================================================================
export type MediaItem = {
  id: string;
  label: string; // shown on the placeholder
  source: string; // where to grab it
  src?: string; // filename in public/media once added
  tone?: "red" | "mono" | "green"; // duotone tint for the slot
};

export const MEDIA: Record<string, MediaItem> = {
  parisStreet: { id: "parisStreet", label: "Paris street · urban sport", source: "Unsplash", tone: "mono" },
  shelf: { id: "shelf", label: "Sneaker shelf — Nike & Adidas front", source: "Unsplash", tone: "mono" },
  drop: { id: "drop", label: "Sneaker drop / queue outside Paris store", source: "puma.com/press", tone: "red" },
  speedcat: { id: "speedcat", label: "Speedcat / NITRO product shot", source: "puma.com/press", tone: "red" },
  runClub: { id: "runClub", label: "Urban run club ambiance", source: "YouTube @PUMA", tone: "mono" },
  duplantis: { id: "duplantis", label: "Puma Running · Mondo Duplantis", source: "YouTube @PUMA", tone: "red" },
  foreverBetter: { id: "foreverBetter", label: "Forever Better · sustainability", source: "puma.com/press", tone: "green" },
  repair: { id: "repair", label: "Repaired / upcycled Puma shoes", source: "puma.com/press", tone: "green" },
  genz: { id: "genz", label: "Gen Z street style", source: "Unsplash", tone: "mono" },
  retail: { id: "retail", label: "Puma store / premium retail", source: "puma.com/press", tone: "red" },
  athlete: { id: "athlete", label: "Puma athlete in action", source: "YouTube Puma Football", tone: "red" },
  parisPresence: { id: "parisPresence", label: "Puma Paris presence", source: "puma.com/press", tone: "mono" },
};
