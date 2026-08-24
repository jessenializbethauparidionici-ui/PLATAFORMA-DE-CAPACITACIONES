import React from "react";
import { COLORS, EMPRESA, SLOGAN_EMPRESA } from "../brand";
import { fontDisplay, fontBody } from "../fonts";

export const LogoMark: React.FC<{ size?: number }> = ({ size = 64 }) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.28,
        backgroundColor: COLORS.white,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: size * 0.52,
          height: size * 0.52,
          borderRadius: "50%",
          border: `${Math.max(3, size * 0.09)}px solid ${COLORS.orange}`,
        }}
      />
    </div>
  );
};

export const Logo: React.FC<{
  markSize?: number;
  showSlogan?: boolean;
  nameSize?: number;
}> = ({ markSize = 64, showSlogan = true, nameSize = 28 }) => {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <LogoMark size={markSize} />
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <span
          style={{
            fontFamily: fontDisplay,
            fontWeight: 700,
            fontSize: nameSize,
            color: COLORS.orange,
            lineHeight: 1,
          }}
        >
          {EMPRESA}
        </span>
        {showSlogan ? (
          <span
            style={{
              fontFamily: fontBody,
              fontWeight: 600,
              fontSize: nameSize * 0.32,
              letterSpacing: 2,
              color: COLORS.gray,
              lineHeight: 1,
            }}
          >
            {SLOGAN_EMPRESA}
          </span>
        ) : null}
      </div>
    </div>
  );
};
