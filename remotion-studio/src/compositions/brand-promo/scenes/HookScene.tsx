import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EditorialChrome } from "../components/EditorialChrome";
import { EDITORIAL_SANS, EDITORIAL_SERIF } from "../fonts";
import {
  BrandPromoProps,
  CAPTION_RESERVED_BOTTOM,
  SAFE_X,
} from "../types";

export const HookScene: React.FC<BrandPromoProps> = ({
  brandName,
  issueStamp,
  hookLineTop,
  hookLineAccent,
  hookSubcopy,
  paperBg,
  paperAlt,
  inkPrimary,
  inkMuted,
  vermilion,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const tagSpring = spring({
    frame: frame + 4,
    fps,
    config: { damping: 20, stiffness: 140 },
  });

  const line1Spring = spring({
    frame: frame - 6,
    fps,
    config: { damping: 18, stiffness: 135, mass: 0.9 },
  });

  const line2Spring = spring({
    frame: frame - 16,
    fps,
    config: { damping: 18, stiffness: 135, mass: 0.9 },
  });

  const subcopySpring = spring({
    frame: frame - 28,
    fps,
    config: { damping: 20, stiffness: 130 },
  });

  const specsSpring = spring({
    frame: frame - 42,
    fps,
    config: { damping: 20, stiffness: 130 },
  });

  const frameSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 19, stiffness: 115, mass: 1 },
  });

  const imageScale = interpolate(frame, [0, durationInFrames - 1], [1.09, 1.01], {
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const imagePanY = interpolate(frame, [0, durationInFrames - 1], [16, -12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const artworkX = interpolate(frameSpring, [0, 1], [48, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const artworkOpacity = interpolate(frameSpring, [0, 1], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: paperBg, overflow: "hidden" }}>
      {/* Subtle Swiss background folio lines */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <line
          x1={1184}
          y1={0}
          x2={1184}
          y2={1080}
          stroke="rgba(20, 20, 19, 0.06)"
          strokeWidth={1}
        />
        <line
          x1={0}
          y1={540}
          x2={1920}
          y2={540}
          stroke="rgba(20, 20, 19, 0.045)"
          strokeWidth={1}
        />
      </svg>

      <EditorialChrome
        sectionNumber="01"
        sectionTitle="Manifesto"
        brandName={brandName}
        vermilion={vermilion}
      />

      {/* Main Editorial Split Stage */}
      <div
        style={{
          position: "absolute",
          left: SAFE_X,
          right: SAFE_X,
          top: 136,
          bottom: CAPTION_RESERVED_BOTTOM,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 72,
        }}
      >
        {/* Left Typography Column */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          {/* Issue Eyebrow */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              marginBottom: 28,
              opacity: interpolate(tagSpring, [0, 1], [0.4, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(tagSpring, [0, 1], [14, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}px)`,
            }}
          >
            <div
              style={{
                width: 44,
                height: 2.5,
                backgroundColor: vermilion,
              }}
            />
            <span
              style={{
                fontFamily: EDITORIAL_SANS,
                fontSize: 18,
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: inkMuted,
              }}
            >
              {issueStamp}
            </span>
          </div>

          {/* Masked Kinetic Headline Line 1 */}
          <div style={{ overflow: "hidden", paddingBottom: 6 }}>
            <h1
              style={{
                margin: 0,
                fontFamily: EDITORIAL_SERIF,
                fontSize: 112,
                fontWeight: 700,
                lineHeight: 1.03,
                letterSpacing: "-0.025em",
                color: inkPrimary,
                opacity: interpolate(line1Spring, [0, 0.35, 1], [0, 0.85, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `translateY(${interpolate(line1Spring, [0, 1], [116, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}px)`,
              }}
            >
              {hookLineTop}
            </h1>
          </div>

          {/* Masked Kinetic Headline Line 2 (Vermilion Italic) */}
          <div style={{ overflow: "hidden", paddingBottom: 14, marginBottom: 24 }}>
            <h1
              style={{
                margin: 0,
                fontFamily: EDITORIAL_SERIF,
                fontSize: 116,
                fontWeight: 700,
                fontStyle: "italic",
                lineHeight: 1.04,
                letterSpacing: "-0.02em",
                color: vermilion,
                opacity: interpolate(line2Spring, [0, 0.35, 1], [0, 0.85, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `translateY(${interpolate(line2Spring, [0, 1], [122, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}px)`,
              }}
            >
              {hookLineAccent}
            </h1>
          </div>

          {/* Subcopy */}
          <p
            style={{
              margin: 0,
              marginBottom: 38,
              maxWidth: 740,
              fontFamily: EDITORIAL_SANS,
              fontSize: 30,
              fontWeight: 400,
              lineHeight: 1.45,
              color: inkMuted,
              opacity: interpolate(subcopySpring, [0, 1], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(subcopySpring, [0, 1], [24, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}px)`,
            }}
          >
            {hookSubcopy}
          </p>

          {/* Editorial Meta Strip */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 28,
              paddingTop: 22,
              borderTop: "1.5px solid rgba(20, 20, 19, 0.14)",
              maxWidth: 700,
              opacity: interpolate(specsSpring, [0, 1], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(specsSpring, [0, 1], [16, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}px)`,
            }}
          >
            {[
              { label: "FORMAT", value: "16:9 FULL HD" },
              { label: "TIMING", value: "30 FPS LOCKED" },
              { label: "ENGINE", value: "REACT + CODE" },
            ].map((item) => (
              <div
                key={item.label}
                style={{ display: "flex", flexDirection: "column", gap: 4 }}
              >
                <span
                  style={{
                    fontFamily: EDITORIAL_SANS,
                    fontSize: 13,
                    fontWeight: 600,
                    letterSpacing: "0.16em",
                    color: vermilion,
                  }}
                >
                  {item.label}
                </span>
                <span
                  style={{
                    fontFamily: EDITORIAL_SANS,
                    fontSize: 19,
                    fontWeight: 600,
                    color: inkPrimary,
                    letterSpacing: "0.02em",
                  }}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Framed Editorial Artwork */}
        <div
          style={{
            width: 560,
            height: 740,
            backgroundColor: paperAlt,
            padding: 18,
            border: "1.5px solid rgba(20, 20, 19, 0.12)",
            boxShadow: "0 24px 60px rgba(20, 20, 19, 0.10)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: artworkOpacity,
            transform: `translateX(${artworkX}px)`,
            position: "relative",
          }}
        >
          {/* Vermilion architectural corner tab */}
          <div
            style={{
              position: "absolute",
              top: -2,
              right: 28,
              width: 56,
              height: 5,
              backgroundColor: vermilion,
            }}
          />

          <div
            style={{
              width: "100%",
              height: 662,
              overflow: "hidden",
              position: "relative",
              backgroundColor: "#E7E2D8",
            }}
          >
            <Img
              src={staticFile("assets/brand-promo/hero-sculpture.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `scale(${imageScale}) translateY(${imagePanY}px)`,
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingTop: 12,
              fontFamily: EDITORIAL_SANS,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.16em",
              color: inkMuted,
              textTransform: "uppercase",
            }}
          >
            <span>FIG. 01 — FORM & MOTION</span>
            <span style={{ color: vermilion }}>2026 EDITION</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
