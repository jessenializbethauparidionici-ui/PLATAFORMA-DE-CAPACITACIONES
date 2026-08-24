import React from "react";
import { COLORS } from "../brand";

/**
 * Marco tipo "ventana de navegador" para enmarcar capturas de pantalla reales
 * de la plataforma dentro del video.
 */
export const BrowserFrame: React.FC<{
  width: number;
  height: number;
  children: React.ReactNode;
}> = ({ width, height, children }) => {
  const barHeight = 46;
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 18,
        overflow: "hidden",
        boxShadow: "0 40px 90px -20px rgba(0,0,0,0.55)",
        border: `1px solid ${COLORS.navyLighter}`,
      }}
    >
      <div
        style={{
          height: barHeight,
          backgroundColor: COLORS.navyLight,
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "0 18px",
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FF5F57" }} />
        <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FEBC2E" }} />
        <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#28C840" }} />
      </div>
      <div
        style={{
          width,
          height: height - barHeight,
          backgroundColor: COLORS.white,
          position: "relative",
        }}
      >
        {children}
      </div>
    </div>
  );
};
