import React from "react";
import { COLORS } from "../brand";

export const ProgressDots: React.FC<{ total: number; active: number }> = ({
  total,
  active,
}) => {
  return (
    <div style={{ display: "flex", gap: 10 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            width: i === active ? 34 : 10,
            height: 10,
            borderRadius: 6,
            backgroundColor: i === active ? COLORS.orange : "rgba(255,255,255,0.18)",
            transition: "all 0.2s",
          }}
        />
      ))}
    </div>
  );
};
