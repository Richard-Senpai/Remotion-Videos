import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL_SANS } from "../fonts";
import { SAFE_TOP, SAFE_X } from "../types";

export const EditorialChrome: React.FC<{
  readonly sectionNumber: string;
  readonly sectionTitle: string;
  readonly brandName: string;
  readonly dark?: boolean;
  readonly vermilion: string;
}> = ({ sectionNumber, sectionTitle, brandName, dark = false, vermilion }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const textColor = dark ? "#E7E5E4" : "#141413";
  const mutedColor = dark ? "#A8A29E" : "#57534E";
  const ruleColor = dark ? "rgba(231, 229, 228, 0.16)" : "rgba(20, 20, 19, 0.14)";

  const lineProgress = interpolate(frame, [0, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sceneRatio = interpolate(frame, [0, durationInFrames - 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE_X,
        right: SAFE_X,
        top: SAFE_TOP,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: EDITORIAL_SANS,
          fontSize: 16,
          fontWeight: 600,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: vermilion,
              display: "inline-block",
            }}
          />
          <span style={{ color: textColor }}>{brandName}</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ color: vermilion }}>{sectionNumber}</span>
          <span style={{ color: mutedColor }}>{sectionTitle}</span>
        </div>
      </div>

      {/* Hairline rule with active scene progress */}
      <div
        style={{
          width: `${lineProgress * 100}%`,
          height: 1.5,
          backgroundColor: ruleColor,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: `${sceneRatio * 100}%`,
            backgroundColor: vermilion,
          }}
        />
      </div>
    </div>
  );
};
