import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Background } from "../components/Background";
import { Reveal } from "../components/Reveal";
import { FeatureIcon } from "../components/FeatureIcon";
import { ProgressDots } from "../components/ProgressDots";
import { LogoMark } from "../components/Logo";
import { COLORS } from "../brand";
import { fontDisplay, fontBody } from "../fonts";
import type { Feature } from "../data";

export const FeatureScene: React.FC<{
  feature: Feature;
  index: number;
  total: number;
}> = ({ feature, index, total }) => {
  const { Icon, accent, eyebrow, title, description } = feature;
  const numberLabel = String(index + 1).padStart(2, "0");

  return (
    <AbsoluteFill>
      <Background />

      <Sequence from={6} layout="none">
        <Audio src={staticFile(`audio/${feature.audioFile}`)} />
      </Sequence>

      {/* número gigante fantasma de fondo */}
      <div
        style={{
          position: "absolute",
          right: 40,
          top: -60,
          fontFamily: fontDisplay,
          fontWeight: 800,
          fontSize: 620,
          color: COLORS.navyLight,
          lineHeight: 1,
          userSelect: "none",
        }}
      >
        {numberLabel}
      </div>

      <AbsoluteFill
        style={{
          padding: "80px 150px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Reveal delay={0} duration={16}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <LogoMark size={44} />
            <span
              style={{
                fontFamily: fontBody,
                fontWeight: 700,
                fontSize: 20,
                letterSpacing: 3,
                color: COLORS.gray,
                textTransform: "uppercase",
              }}
            >
              {eyebrow}
            </span>
          </div>
        </Reveal>

        <div style={{ display: "flex", alignItems: "center", gap: 56, maxWidth: 1500 }}>
          <FeatureIcon Icon={Icon} accent={accent} size={168} delay={4} />
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <Reveal delay={14} duration={20} y={28}>
              <h2
                style={{
                  fontFamily: fontDisplay,
                  fontWeight: 800,
                  fontSize: 58,
                  lineHeight: 1.15,
                  color: COLORS.white,
                  margin: 0,
                }}
              >
                {title}
              </h2>
            </Reveal>
            <Reveal delay={28} duration={18}>
              <p
                style={{
                  fontFamily: fontBody,
                  fontWeight: 500,
                  fontSize: 27,
                  lineHeight: 1.5,
                  color: COLORS.gray,
                  margin: 0,
                  maxWidth: 1050,
                }}
              >
                {description}
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={10} duration={16}>
          <ProgressDots total={total} active={index} />
        </Reveal>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
