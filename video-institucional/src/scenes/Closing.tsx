import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Background } from "../components/Background";
import { Logo } from "../components/Logo";
import { Reveal } from "../components/Reveal";
import { COLORS, TITULO_PROYECTO, AUTORA, CARGO_AUTORA } from "../brand";
import { fontDisplay, fontBody } from "../fonts";

export const Closing: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background />
      <Sequence from={6} layout="none">
        <Audio src={staticFile("audio/closing.mp3")} />
      </Sequence>
      <AbsoluteFill
        style={{
          padding: "100px 150px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 40,
        }}
      >
        <Reveal delay={0} duration={20}>
          <h2
            style={{
              fontFamily: fontDisplay,
              fontWeight: 800,
              fontSize: 56,
              lineHeight: 1.3,
              color: COLORS.white,
              margin: 0,
              maxWidth: 1400,
            }}
          >
            Una sola plataforma para gestionar personas, cursos y
            cumplimiento — con menos riesgo y más visibilidad para gerencia.
          </h2>
        </Reveal>

        <Reveal delay={26} duration={18}>
          <div
            style={{
              width: 120,
              height: 2,
              backgroundColor: "transparent",
            }}
          />
        </Reveal>

        <Reveal delay={40} duration={22}>
          <div style={{ transform: "scale(1.15)" }}>
            <Logo markSize={80} nameSize={40} />
          </div>
        </Reveal>

        <Reveal delay={64} duration={20}>
          <span
            style={{
              fontFamily: fontBody,
              fontWeight: 500,
              fontSize: 24,
              color: COLORS.gray,
              maxWidth: 900,
            }}
          >
            {TITULO_PROYECTO}
          </span>
        </Reveal>

        <Reveal delay={80} duration={20}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4, marginTop: 20 }}>
            <span
              style={{
                fontFamily: fontBody,
                fontWeight: 700,
                fontSize: 22,
                color: COLORS.white,
              }}
            >
              Creado por {AUTORA}
            </span>
            <span
              style={{
                fontFamily: fontBody,
                fontWeight: 500,
                fontSize: 19,
                color: COLORS.gray,
              }}
            >
              {CARGO_AUTORA}
            </span>
          </div>
        </Reveal>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
