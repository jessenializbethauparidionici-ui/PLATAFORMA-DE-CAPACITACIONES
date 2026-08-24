import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Background } from "../components/Background";
import { Logo } from "../components/Logo";
import { Reveal } from "../components/Reveal";
import { COLORS, TITULO_PROYECTO, AUTORA, CARGO_AUTORA } from "../brand";
import { fontDisplay, fontBody } from "../fonts";

export const Intro: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background />
      <Sequence from={6} layout="none">
        <Audio src={staticFile("audio/intro.mp3")} />
      </Sequence>
      <AbsoluteFill
        style={{
          padding: "90px 140px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Reveal delay={0} duration={20}>
          <Logo markSize={72} nameSize={34} />
        </Reveal>

        <div style={{ display: "flex", flexDirection: "column", gap: 26, maxWidth: 1400 }}>
          <Reveal delay={14} duration={20}>
            <span
              style={{
                fontFamily: fontBody,
                fontWeight: 700,
                fontSize: 24,
                letterSpacing: 4,
                color: COLORS.tealSoft,
                textTransform: "uppercase",
              }}
            >
              Presentación a Gerencia
            </span>
          </Reveal>
          <Reveal delay={22} duration={24} y={34}>
            <h1
              style={{
                fontFamily: fontDisplay,
                fontWeight: 800,
                fontSize: 76,
                lineHeight: 1.08,
                color: COLORS.white,
                margin: 0,
              }}
            >
              {TITULO_PROYECTO}
            </h1>
          </Reveal>
          <Reveal delay={46} duration={20}>
            <p
              style={{
                fontFamily: fontBody,
                fontWeight: 500,
                fontSize: 30,
                color: COLORS.gray,
                margin: 0,
                maxWidth: 1100,
              }}
            >
              Mejora operativa en la gestión de Seguridad y Salud en el Trabajo (HSE)
            </p>
          </Reveal>
        </div>

        <Reveal delay={70} duration={20}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span
              style={{
                fontFamily: fontBody,
                fontWeight: 700,
                fontSize: 24,
                color: COLORS.white,
              }}
            >
              {AUTORA}
            </span>
            <span
              style={{
                fontFamily: fontBody,
                fontWeight: 500,
                fontSize: 20,
                color: COLORS.gray,
              }}
            >
              {CARGO_AUTORA} · Creadora de la plataforma
            </span>
          </div>
        </Reveal>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
