import { continueRender, delayRender, staticFile } from "remotion";

// Self-hosted from public/fonts so rendering needs ZERO network (works offline / in CI).
const ARCHIVO_FAMILY = "ArchivoLocal";
const ARCHIVO_BLACK_FAMILY = "ArchivoBlackLocal";

if (typeof FontFace !== "undefined" && typeof document !== "undefined") {
  const handle = delayRender("Loading Puma fonts");
  const archivo = new FontFace(
    ARCHIVO_FAMILY,
    `url(${staticFile("fonts/archivo-variable.woff2")}) format("woff2")`,
    { weight: "100 900" }, // Archivo is a variable font
  );
  const black = new FontFace(
    ARCHIVO_BLACK_FAMILY,
    `url(${staticFile("fonts/archivoblack-400.woff2")}) format("woff2")`,
    { weight: "400" },
  );
  Promise.all([archivo.load(), black.load()])
    .then((loaded) => {
      loaded.forEach((f) => document.fonts.add(f));
      continueRender(handle);
    })
    .catch(() => continueRender(handle));
}

// Always keep a sans-serif fallback so we never drop to the browser serif default.
export const ARCHIVO = `${ARCHIVO_FAMILY}, sans-serif`;
export const ARCHIVO_BLACK = `${ARCHIVO_BLACK_FAMILY}, ${ARCHIVO_FAMILY}, sans-serif`;
