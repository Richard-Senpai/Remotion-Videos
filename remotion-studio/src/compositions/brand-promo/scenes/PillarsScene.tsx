import React from "react";
import {
  AbsoluteFill,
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

type PillarItem = {
  readonly index: string;
  readonly title: string;
  readonly body: string;
  readonly metric: string;
  readonly delay: number;
  readonly icon: "orbit" | "blocks" | "prism";
};

const PILLARS: readonly PillarItem[] = [
  {
    index: "01",
    title: "Deterministic",
    body: "Every animation computes strictly from frame index—delivering zero drift across parallel headless renders.",
    metric: "FRAME-EXACT",
    delay: 14,
    icon: "orbit",
  },
  {
    index: "02",
    title: "Componentized",
    body: "Brand typography, color tokens, and reusable motion scenes live cleanly as version-controlled React modules.",
    metric: "DESIGN TOKENS",
    delay: 42,
    icon: "blocks",
  },
  {
    index: "03",
    title: "Scalable",
    body: "Render broadcast-ready 1080p masters automatically from one source of truth—no manual timeline rework.",
    metric: "AUTOMATED EXPORT",
    delay: 70,
    icon: "prism",
  },
];

const PillarIcon: React.FC<{
  readonly kind: PillarItem["icon"];
  readonly vermilion: string;
  readonly rotationDeg: number;
}> = ({ kind, vermilion, rotationDeg }) => {
  if (kind === "orbit") {
    return (
      <svg width={52} height={52} viewBox="0 0 52 52">
        <circle
          cx={26}
          cy={26}
          r={20}
          fill="none"
          stroke="rgba(248,247,244,0.28)"
          strokeWidth={1.5}
        />
        <g transform={`rotate(${rotationDeg} 26 26)`}>
          <circle
            cx={26}
            cy={26}
            r={12}
            fill="none"
            stroke={vermilion}
            strokeWidth={2}
            strokeDasharray="48 24"
          />
          <circle cx={26} cy={6} r={3.5} fill={vermilion} />
        </g>
        <circle cx={26} cy={26} r={3.5} fill="#F8F7F4" />
      </svg>
    );
  }

  if (kind === "blocks") {
    return (
      <svg width={52} height={52} viewBox="0 0 52 52">
        <rect
          x={6}
          y={6}
          width={18}
          height={18}
          rx={3}
          fill="none"
          stroke="#F8F7F4"
          strokeWidth={1.8}
        />
        <rect
          x={28}
          y={6}
          width={18}
          height={18}
          rx={3}
          fill={vermilion}
        />
        <rect
          x={6}
          y={28}
          width={18}
          height={18}
          rx={3}
          fill="rgba(248,247,244,0.16)"
          stroke="rgba(248,247,244,0.45)"
          strokeWidth={1.5}
        />
        <rect
          x={28}
          y={28}
          width={18}
          height={18}
          rx={3}
          fill="none"
          stroke="rgba(248,247,244,0.35)"
          strokeWidth={1.5}
          strokeDasharray="4 4"
        />
      </svg>
    );
  }

  return (
    <svg width={52} height={52} viewBox="0 0 52 52">
      <polygon
        points="26,6 46,42 6,42"
        fill="none"
        stroke="rgba(248,247,244,0.35)"
        strokeWidth={1.8}
      />
      <polygon
        points="22,20 35,28 22,36"
        fill={vermilion}
      />
    </svg>
  );
};

export const PillarsScene: React.FC<BrandPromoProps> = ({
  brandName,
  darkBg,
  paperBg,
  vermilion,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 18, stiffness: 135 },
  });

  const activeCardIndex = frame < 56 ? 0 : frame < 96 ? 1 : 2;
  const orbitDeg = interpolate(frame, [0, 179], [0, 120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: darkBg, overflow: "hidden" }}>
      {/* Subtle architectural dark grid */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {[480, 960, 1440].map((x) => (
          <line
            key={x}
            x1={x}
            y1={0}
            x2={x}
            y2={1080}
            stroke="rgba(248, 247, 244, 0.04)"
            strokeWidth={1}
          />
        ))}
      </svg>

      <EditorialChrome
        sectionNumber="02"
        sectionTitle="Value Pillars"
        brandName={brandName}
        dark
        vermilion={vermilion}
      />

      <div
        style={{
          position: "absolute",
          left: SAFE_X,
          right: SAFE_X,
          top: 146,
          bottom: CAPTION_RESERVED_BOTTOM,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Top Heading Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            opacity: interpolate(headerSpring, [0, 1], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${interpolate(headerSpring, [0, 1], [28, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}px)`,
          }}
        >
          <h2
            style={{
              margin: 0,
              fontFamily: EDITORIAL_SERIF,
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: paperBg,
            }}
          >
            Built on{" "}
            <span style={{ fontStyle: "italic", color: vermilion }}>
              Three Pillars
            </span>
          </h2>

          <p
            style={{
              margin: 0,
              maxWidth: 460,
              textAlign: "right",
              fontFamily: EDITORIAL_SANS,
              fontSize: 22,
              lineHeight: 1.45,
              color: "#A8A29E",
            }}
          >
            Editorial visual craft engineered with software reliability.
          </p>
        </div>

        {/* 3 Pillar Cards */}
        <div
          style={{
            display: "flex",
            gap: 32,
            height: 556,
            alignItems: "stretch",
          }}
        >
          {PILLARS.map((pillar, idx) => {
            const cardSpring = spring({
              frame: frame - pillar.delay,
              fps,
              config: { damping: 17, stiffness: 130, mass: 0.9 },
            });

            const cardY = interpolate(cardSpring, [0, 1], [54, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

            const cardOpacity = interpolate(cardSpring, [0, 1], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

            const isHighlighted = idx === activeCardIndex;

            return (
              <div
                key={pillar.index}
                style={{
                  flex: 1,
                  backgroundColor: isHighlighted
                    ? "rgba(248, 247, 244, 0.065)"
                    : "rgba(248, 247, 244, 0.03)",
                  border: isHighlighted
                    ? `1.5px solid ${vermilion}`
                    : "1.5px solid rgba(248, 247, 244, 0.12)",
                  padding: "42px 38px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  position: "relative",
                  opacity: cardOpacity,
                  transform: `translateY(${cardY}px)`,
                }}
              >
                {/* Top Vermilion Bar */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 4,
                    backgroundColor: isHighlighted
                      ? vermilion
                      : "rgba(248, 247, 244, 0.14)",
                  }}
                />

                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 42,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: EDITORIAL_SERIF,
                        fontSize: 48,
                        fontWeight: 700,
                        fontStyle: "italic",
                        color: vermilion,
                        lineHeight: 1,
                      }}
                    >
                      {pillar.index}
                    </span>
                    <PillarIcon
                      kind={pillar.icon}
                      vermilion={vermilion}
                      rotationDeg={orbitDeg}
                    />
                  </div>

                  <h3
                    style={{
                      margin: 0,
                      marginBottom: 20,
                      fontFamily: EDITORIAL_SERIF,
                      fontSize: 44,
                      fontWeight: 600,
                      color: paperBg,
                      letterSpacing: "-0.015em",
                    }}
                  >
                    {pillar.title}
                  </h3>

                  <p
                    style={{
                      margin: 0,
                      fontFamily: EDITORIAL_SANS,
                      fontSize: 23,
                      lineHeight: 1.55,
                      color: "#D6D3D1",
                    }}
                  >
                    {pillar.body}
                  </p>
                </div>

                <div
                  style={{
                    paddingTop: 22,
                    borderTop: "1px solid rgba(248, 247, 244, 0.14)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontFamily: EDITORIAL_SANS,
                    fontSize: 15,
                    fontWeight: 600,
                    letterSpacing: "0.18em",
                    color: isHighlighted ? vermilion : "#A8A29E",
                  }}
                >
                  <span>{pillar.metric}</span>
                  <span>●</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
