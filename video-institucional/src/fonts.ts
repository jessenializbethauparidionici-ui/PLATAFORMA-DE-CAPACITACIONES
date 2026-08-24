import { continueRender, delayRender, staticFile } from "remotion";

// Las tipografías se sirven como archivos locales (public/fonts) en vez de
// pedirlas a Google Fonts en tiempo de render: el Chromium headless del
// entorno de renderizado no tiene salida a internet garantizada.
export const fontDisplay = "PC-Poppins";
export const fontBody = "PC-Inter";

const FONTS: Array<{ family: string; weight: string; file: string }> = [
  { family: fontBody, weight: "400", file: "Inter-400.ttf" },
  { family: fontBody, weight: "500", file: "Inter-500.ttf" },
  { family: fontBody, weight: "600", file: "Inter-600.ttf" },
  { family: fontBody, weight: "700", file: "Inter-700.ttf" },
  { family: fontDisplay, weight: "700", file: "Poppins-700.ttf" },
  { family: fontDisplay, weight: "800", file: "Poppins-800.ttf" },
];

const handle = delayRender("Cargando tipografías locales (Poppins/Inter)");

export const fontsReady = Promise.all(
  FONTS.map(async ({ family, weight, file }) => {
    const fontFace = new FontFace(family, `url(${staticFile(`fonts/${file}`)})`, {
      weight,
    });
    const loaded = await fontFace.load();
    document.fonts.add(loaded);
  }),
)
  .then(() => continueRender(handle))
  .catch((err) => {
    console.error("No se pudieron cargar las fuentes locales:", err);
    continueRender(handle);
  });
