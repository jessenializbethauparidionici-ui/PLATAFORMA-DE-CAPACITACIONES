import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { COLORS } from "../brand";

/**
 * Fondo institucional: azul marino con arcos concéntricos naranja/verde
 * en la esquina inferior derecha, replicando el motivo de la presentación
 * original de Ecocentury. Se reutiliza en todas las escenas para dar
 * consistencia visual al video.
 */
export const Background: React.FC<{ dim?: boolean }> = ({ dim = false }) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 3600], [0, 40]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: COLORS.navy,
        overflow: "hidden",
      }}
    >
      {/* resplandor superior izquierdo, sutil */}
      <div
        style={{
          position: "absolute",
          top: -300,
          left: -200,
          width: 900,
          height: 900,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.navyLighter} 0%, transparent 70%)`,
          opacity: 0.6,
        }}
      />

      {/* arcos concéntricos inferior derecha */}
      <svg
        width={1000}
        height={1000}
        style={{
          position: "absolute",
          bottom: -420 + drift * 0.1,
          right: -420,
        }}
        viewBox="0 0 1000 1000"
      >
        <circle
          cx={500}
          cy={500}
          r={470}
          fill="none"
          stroke={COLORS.teal}
          strokeWidth={3}
          opacity={0.35}
        />
        <circle
          cx={500}
          cy={500}
          r={390}
          fill="none"
          stroke={COLORS.orange}
          strokeWidth={3}
          opacity={0.3}
        />
        <circle
          cx={500}
          cy={500}
          r={310}
          fill="none"
          stroke={COLORS.tealSoft}
          strokeWidth={2}
          opacity={0.22}
        />
      </svg>

      {dim ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: COLORS.navyDarker,
            opacity: 0.45,
          }}
        />
      ) : null}
    </div>
  );
};
