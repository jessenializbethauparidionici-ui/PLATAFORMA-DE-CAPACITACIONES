import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Boxes, BellRing, Eye } from "lucide-react";
import { Background } from "../components/Background";
import { Reveal } from "../components/Reveal";
import { COLORS } from "../brand";
import { fontDisplay, fontBody } from "../fonts";

const bullets = [
  { Icon: Boxes, label: "Todo el control en un solo lugar" },
  { Icon: BellRing, label: "Alertas automáticas de vencimientos" },
  { Icon: Eye, label: "Visibilidad inmediata para gerencia" },
];

export const Objective: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background />
      <Sequence from={6} layout="none">
        <Audio src={staticFile("audio/objective.mp3")} />
      </Sequence>
      <AbsoluteFill
        style={{
          padding: "0 150px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 56,
        }}
      >
        <Reveal delay={0} duration={18}>
          <span
            style={{
              fontFamily: fontBody,
              fontWeight: 700,
              fontSize: 24,
              letterSpacing: 4,
              color: COLORS.orangeSoft,
              textTransform: "uppercase",
            }}
          >
            El objetivo
          </span>
        </Reveal>

        <Reveal delay={8} duration={22} y={30}>
          <h2
            style={{
              fontFamily: fontDisplay,
              fontWeight: 800,
              fontSize: 60,
              lineHeight: 1.25,
              color: COLORS.white,
              margin: 0,
              maxWidth: 1500,
            }}
          >
            Centralizar y automatizar el control de cursos, autorizaciones y
            salud ocupacional del personal.
          </h2>
        </Reveal>

        <div style={{ display: "flex", gap: 28, marginTop: 10 }}>
          {bullets.map((b, i) => (
            <Reveal key={b.label} delay={40 + i * 14} duration={16} y={20}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  backgroundColor: COLORS.navyLight,
                  border: `1px solid ${COLORS.navyLighter}`,
                  borderRadius: 18,
                  padding: "20px 26px",
                }}
              >
                <b.Icon size={32} color={COLORS.tealSoft} strokeWidth={1.8} />
                <span
                  style={{
                    fontFamily: fontBody,
                    fontWeight: 600,
                    fontSize: 22,
                    color: COLORS.white,
                  }}
                >
                  {b.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
