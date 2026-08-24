import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Background } from "../components/Background";
import { BrowserFrame } from "../components/BrowserFrame";
import { Reveal } from "../components/Reveal";
import { COLORS } from "../brand";
import { fontDisplay, fontBody } from "../fonts";
import { SCREENSHOTS } from "../data-screenshots";

const LEAD = 55; // frames antes de que empiece a rotar la primera captura
const FADE = 15;

export const ScreenshotsShowcase: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const rotateFrames = durationInFrames - LEAD;
  const segLen = rotateFrames / SCREENSHOTS.length;

  const activeIndex = Math.min(
    SCREENSHOTS.length - 1,
    Math.max(0, Math.floor((frame - LEAD) / segLen)),
  );

  return (
    <AbsoluteFill>
      <Background />
      <Sequence from={6} layout="none">
        <Audio src={staticFile("audio/screens.mp3")} />
      </Sequence>

      <AbsoluteFill
        style={{
          padding: "70px 150px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
        }}
      >
        <div style={{ alignSelf: "flex-start", display: "flex", flexDirection: "column", gap: 18 }}>
          <Reveal delay={0} duration={16}>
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
              En la práctica
            </span>
          </Reveal>
          <Reveal delay={8} duration={20} y={26}>
            <h2
              style={{
                fontFamily: fontDisplay,
                fontWeight: 800,
                fontSize: 52,
                color: COLORS.white,
                margin: 0,
              }}
            >
              Así se ve en la plataforma
            </h2>
          </Reveal>
        </div>

        <Reveal delay={20} duration={20}>
          <BrowserFrame width={1500} height={780}>
            {SCREENSHOTS.map((shot, i) => {
              const segStart = LEAD + i * segLen;
              const segEnd = LEAD + (i + 1) * segLen;
              const opacity = interpolate(
                frame,
                [segStart - FADE, segStart, segEnd - FADE, segEnd],
                [i === 0 ? 1 : 0, 1, 1, i === SCREENSHOTS.length - 1 ? 1 : 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              );
              return (
                <div
                  key={shot.file}
                  style={{
                    position: "absolute",
                    inset: 0,
                    opacity,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Img
                    src={staticFile(`screenshots/${shot.file}`)}
                    style={{
                      maxWidth: "94%",
                      maxHeight: "92%",
                      objectFit: "contain",
                      boxShadow: "0 0 0 1px rgba(0,0,0,0.06)",
                    }}
                  />
                </div>
              );
            })}
          </BrowserFrame>
        </Reveal>

        <div
          style={{
            fontFamily: fontBody,
            fontWeight: 600,
            fontSize: 26,
            color: COLORS.gray,
          }}
        >
          {SCREENSHOTS[activeIndex].label}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
