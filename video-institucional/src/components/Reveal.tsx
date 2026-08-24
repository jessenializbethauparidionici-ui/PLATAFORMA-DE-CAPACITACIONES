import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";

/**
 * Envuelve contenido y lo revela con un fade + deslizamiento vertical suave.
 * `delay` está en frames relativos al inicio de la escena.
 */
export const Reveal: React.FC<{
  delay?: number;
  duration?: number;
  y?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ delay = 0, duration = 18, y = 24, children, style }) => {
  const frame = useCurrentFrame();
  const local = frame - delay;

  const opacity = interpolate(local, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const translateY = interpolate(local, [0, duration], [y, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div style={{ ...style, opacity, transform: `translateY(${translateY}px)` }}>
      {children}
    </div>
  );
};
