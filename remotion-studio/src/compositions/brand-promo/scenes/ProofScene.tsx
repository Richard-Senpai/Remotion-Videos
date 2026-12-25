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

export const ProofScene: React.FC<BrandPromoProps> = ({
  brandName,
  quoteText,
  quoteAuthor,
  paperBg,
  paperAlt,
  inkPrimary,
  inkMuted,
  vermilion,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const mediaSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 18, stiffness: 120, mass: 0.95 },
  });

  const statsSpring = spring({
    frame: frame - 14,
    fps,
    config: { damping: 18, stiffness: 135 },
  });

  const quoteSpring = spring({
    frame: frame - 34,
    fps,
    config: { damping: 19, stiffness: 125 },
  });

  const zoom = interpolate(frame, [0, durationInFrames - 1], [1.08, 1.0], {
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fpsCount = Math.round(
    interpolate(frame, [10, 48], [0, 30], {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const deterministicPct = Math.round(
    interpolate(frame, [16, 56], [0, 100], {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const resValue = Math.round(
    interpolate(frame, [22, 62], [720, 1080], {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  return (
    <AbsoluteFill style={{ backgroundColor: paperBg, overflow: "hidden" }}>
      <EditorialChrome
        sectionNumber="03"
        sectionTitle="Craft & Proof"
        brandName={brandName}
        vermilion={vermilion}
      />

      <div
        style={{
          position: "absolute",
          left: SAFE_X,
          right: SAFE_X,
          top: 136,
          bottom: CAPTION_RESERVED_BOTTOM,
          display: "flex",
          alignItems: "center",
          gap: 76,
        }}
      >
        {/* Left Framed Monolith Artwork */}
        <div
          style={{
            width: 556,
            height: 740,
            backgroundColor: paperAlt,
            padding: 18,
            border: "1.5px solid rgba(20, 20, 19, 0.12)",
            boxShadow: "0 24px 56px rgba(20, 20, 19, 0.11)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
            opacity: interpolate(mediaSpring, [0, 1], [0.25, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translateX(${interpolate(mediaSpring, [0, 1], [-44, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}px)`,
          }}
        >
          {/* Vermilion left spine */}
          <div
            style={{
              position: "absolute",
              left: -2,
              top: 44,
              width: 5,
              height: 92,
              backgroundColor: vermilion,
            }}
          />

          <div
            style={{
              width: "100%",
              height: 662,
              overflow: "hidden",
              backgroundColor: "#262624",
            }}
          >
            <Img
              src={staticFile("assets/brand-promo/studio-monolith.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `scale(${zoom})`,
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
            <span>FIG. 02 — ARCHITECTURAL GRID</span>
            <span style={{ color: vermilion }}>MONOLITH SERIES</span>
          </div>
        </div>

        {/* Right Proof Metrics + Editorial Pull-Quote */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 44,
          }}
        >
          {/* Animated Metrics Row */}
          <div
            style={{
              display: "flex",
              gap: 28,
              opacity: interpolate(statsSpring, [0, 1], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(statsSpring, [0, 1], [28, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}px)`,
            }}
          >
            {[
              { value: `${fpsCount}`, unit: "FPS", label: "LOCKED CADENCE" },
              { value: `${deterministicPct}%`, unit: "", label: "DETERMINISTIC" },
              { value: `${resValue}p`, unit: "", label: "MASTER CLARITY" },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  flex: 1,
                  backgroundColor: paperAlt,
                  border: "1.5px solid rgba(20, 20, 19, 0.10)",
                  padding: "28px 26px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      fontFamily: EDITORIAL_SERIF,
                      fontSize: 64,
                      fontWeight: 700,
                      lineHeight: 1,
                      color: inkPrimary,
                      letterSpacing: "-0.02em",
                      fontVariantNumeric: "lining-nums tabular-nums",
                    }}
                  >
                    {stat.value}
                  </span>
                  {stat.unit ? (
                    <span
                      style={{
                        fontFamily: EDITORIAL_SANS,
                        fontSize: 20,
                        fontWeight: 700,
                        color: vermilion,
                        letterSpacing: "0.08em",
                      }}
                    >
                      {stat.unit}
                    </span>
                  ) : null}
                </div>
                <span
                  style={{
                    fontFamily: EDITORIAL_SANS,
                    fontSize: 14,
                    fontWeight: 600,
                    letterSpacing: "0.16em",
                    color: inkMuted,
                  }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Vermilion Rule Divider */}
          <div
            style={{
              width: interpolate(quoteSpring, [0, 1], [0, 140], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              height: 3.5,
              backgroundColor: vermilion,
            }}
          />

          {/* Editorial Pull-Quote */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 24,
              opacity: interpolate(quoteSpring, [0, 1], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(quoteSpring, [0, 1], [30, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}px)`,
            }}
          >
            <blockquote
              style={{
                margin: 0,
                fontFamily: EDITORIAL_SERIF,
                fontSize: 56,
                fontWeight: 600,
                fontStyle: "italic",
                lineHeight: 1.2,
                letterSpacing: "-0.015em",
                color: inkPrimary,
              }}
            >
              <span style={{ color: vermilion, fontStyle: "normal" }}>“</span>
              {quoteText}
              <span style={{ color: vermilion, fontStyle: "normal" }}>”</span>
            </blockquote>

            <div
              style={{
                fontFamily: EDITORIAL_SANS,
                fontSize: 18,
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: inkMuted,
              }}
            >
              — {quoteAuthor}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
