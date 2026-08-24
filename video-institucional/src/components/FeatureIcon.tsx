import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";
import { COLORS } from "../brand";
import type { LucideIcon } from "lucide-react";

export const FeatureIcon: React.FC<{
  Icon: LucideIcon;
  accent: string;
  size?: number;
  delay?: number;
}> = ({ Icon, accent, size = 140, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, mass: 0.6, stiffness: 140 },
  });

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: COLORS.navyLighter,
        border: `2px solid ${accent}55`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${scale})`,
        boxShadow: `0 0 60px -10px ${accent}66`,
        flexShrink: 0,
      }}
    >
      <Icon size={size * 0.46} color={accent} strokeWidth={1.8} />
    </div>
  );
};
