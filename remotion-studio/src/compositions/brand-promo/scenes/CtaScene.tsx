import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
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

export const CtaScene: React.FC<BrandPromoProps> = ({
  brandName,
  tagline,
  ctaLabel,
  ctaUrl,
  paperBg,
  inkPrimary,
  inkMuted,
  vermilion,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 20, stiffness: 140 },
  });

  const titleSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 18, stiffness: 130, mass: 0.9 },
  });

  const taglineSpring = spring({
    frame: frame - 22,
    fps,
    config: { damping: 18, stiffness: 130 },
  });

  const buttonSpring = spring({
    frame: frame - 34,
    fps,
    config: { damping: 16, stiffness: 145, mass: 0.85 },
  });

  const ruleWidth = interpolate(titleSpring, [0, 1], [0, 220], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sweepX = interpolate(frame, [50, 108], [-180, 480], {
    easing: Easing.bezier(0.4, 0, 0.2, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ringRotate = interpolate(frame, [0, 134], [0, 28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: paperBg, overflow: "hidden" }}>
      {/* Subtle architectural concentric circles */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <g transform={`rotate(${ringRotate} 960 510)`}>
          <circle
            cx={960}
            cy={510}
            r={340}
            fill="none"
            stroke="rgba(20, 20, 19, 0.07)"
            strokeWidth={1.5}
            strokeDasharray="6 12"
          />
          <circle
            cx={960}
            cy={510}
            r={490}
            fill="none"
            stroke="rgba(230, 57, 38, 0.12)"
            strokeWidth={1}
          />
        </g>
      </svg>

      <EditorialChrome
        sectionNumber="04"
        sectionTitle="Launch"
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
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        {/* Launch Pill */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 22px",
            borderRadius: 999,
            border: "1.5px solid rgba(20, 20, 19, 0.16)",
            backgroundColor: "rgba(255, 255, 255, 0.65)",
            marginBottom: 28,
            opacity: interpolate(badgeSpring, [0, 1], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${interpolate(badgeSpring, [0, 1], [16, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}px)`,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: vermilion,
            }}
          />
          <span
            style={{
              fontFamily: EDITORIAL_SANS,
              fontSize: 16,
              fontWeight: 600,
              letterSpacing: "0.2em",
              color: inkPrimary,
            }}
          >
            READY FOR PRODUCTION
          </span>
        </div>

        {/* Brand Lockup */}
        <div style={{ overflow: "hidden", paddingBottom: 10 }}>
          <h1
            style={{
              margin: 0,
              fontFamily: EDITORIAL_SERIF,
              fontSize: 118,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.025em",
              color: inkPrimary,
              opacity: interpolate(titleSpring, [0, 0.4, 1], [0, 0.9, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(titleSpring, [0, 1], [110, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}px)`,
            }}
          >
            {brandName}
          </h1>
        </div>

        {/* Vermilion Accent Rule */}
        <div
          style={{
            width: ruleWidth,
            height: 4,
            backgroundColor: vermilion,
            marginTop: 18,
            marginBottom: 26,
          }}
        />

        {/* Italic Tagline */}
        <p
          style={{
            margin: 0,
            marginBottom: 46,
            fontFamily: EDITORIAL_SERIF,
            fontSize: 48,
            fontWeight: 500,
            fontStyle: "italic",
            color: inkMuted,
            opacity: interpolate(taglineSpring, [0, 1], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${interpolate(taglineSpring, [0, 1], [22, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}px)`,
          }}
        >
          {tagline}
        </p>

        {/* High-Contrast Charcoal CTA Pill with Deterministic Light Sweep */}
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            backgroundColor: inkPrimary,
            color: paperBg,
            padding: "24px 56px",
            borderRadius: 999,
            display: "inline-flex",
            alignItems: "center",
            gap: 18,
            boxShadow: "0 18px 40px rgba(20, 20, 19, 0.22)",
            marginBottom: 24,
            opacity: interpolate(buttonSpring, [0, 1], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `scale(${interpolate(buttonSpring, [0, 1], [0.9, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })})`,
          }}
        >
          <span
            style={{
              fontFamily: EDITORIAL_SANS,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              position: "relative",
              zIndex: 2,
            }}
          >
            {ctaLabel}
          </span>
          <span
            style={{
              width: 38,
              height: 38,
              borderRadius: "50%",
              backgroundColor: vermilion,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              zIndex: 2,
            }}
          >
            <svg width={18} height={18} viewBox="0 0 18 18" fill="none">
              <path
                d="M3.5 9H14.5M14.5 9L9.75 4.25M14.5 9L9.75 13.75"
                stroke={paperBg}
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          {/* Shimmer sweep */}
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: sweepX,
              width: 130,
              background:
                "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.22) 50%, rgba(255,255,255,0) 100%)",
              transform: "skewX(-18deg)",
              zIndex: 1,
            }}
          />
        </div>

        {/* Clean Footer URL */}
        <div
          style={{
            fontFamily: EDITORIAL_SANS,
            fontSize: 20,
            fontWeight: 600,
            letterSpacing: "0.14em",
            color: inkMuted,
            opacity: interpolate(buttonSpring, [0, 1], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {ctaUrl}
        </div>
      </div>
    </AbsoluteFill>
  );
};
