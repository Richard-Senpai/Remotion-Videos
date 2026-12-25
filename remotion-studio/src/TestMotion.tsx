import React from "react";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const { fontFamily: displayFont } = loadSpaceGrotesk("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

const { fontFamily: monoFont } = loadJetBrainsMono("normal", {
  weights: ["500", "600"],
  subsets: ["latin"],
});

export type TestMotionProps = {
  readonly brandTitle: string;
  readonly tagline: string;
  readonly eyebrow: string;
  readonly accentColor: string;
  readonly secondaryAccent: string;
};

const SAFE_X = 140;
const SAFE_Y = 108;

const GeometricBackdrop: React.FC<{
  readonly accentColor: string;
  readonly secondaryAccent: string;
}> = ({ accentColor, secondaryAccent }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const gridOpacity = interpolate(frame, [0, 24], [0.22, 0.36], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const glowScale = interpolate(frame, [0, 90, 179], [0.82, 1.08, 1.0], {
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sweepX = interpolate(frame, [0, durationInFrames - 1], [-420, 420], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const reticleInset = interpolate(frame, [0, 28], [24, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const gridLinesX = [240, 480, 720, 960, 1200, 1440, 1680];
  const gridLinesY = [180, 360, 540, 720, 900];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#060A14",
        overflow: "hidden",
      }}
    >
      {/* Radial ambient glow */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 1440,
          height: 960,
          marginLeft: -720 + sweepX * 0.22,
          marginTop: -480,
          background: `radial-gradient(closest-side, ${accentColor}2E 0%, ${secondaryAccent}14 48%, rgba(6, 10, 20, 0) 100%)`,
          transform: `scale(${glowScale})`,
        }}
      />

      {/* Deterministic architectural SVG grid & diagonal construction lines */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, opacity: gridOpacity }}
      >
        {gridLinesX.map((x) => (
          <line
            key={`gx-${x}`}
            x1={x}
            y1={0}
            x2={x}
            y2={1080}
            stroke="#1E293B"
            strokeWidth={x === 960 ? 1.5 : 1}
            strokeDasharray={x === 960 ? "6 8" : undefined}
          />
        ))}
        {gridLinesY.map((y) => (
          <line
            key={`gy-${y}`}
            x1={0}
            y1={y}
            x2={1920}
            y2={y}
            stroke="#1E293B"
            strokeWidth={y === 540 ? 1.5 : 1}
            strokeDasharray={y === 540 ? "6 8" : undefined}
          />
        ))}
        <circle
          cx={960}
          cy={540}
          r={430}
          fill="none"
          stroke="#1E3A5F"
          strokeWidth={1}
          strokeDasharray="4 10"
        />
        <circle
          cx={960}
          cy={540}
          r={580}
          fill="none"
          stroke="#172554"
          strokeWidth={1}
        />
      </svg>

      {/* Safe-area corner reticles */}
      {[
        { top: SAFE_Y - reticleInset, left: SAFE_X - reticleInset, rx: 1, ry: 1 },
        { top: SAFE_Y - reticleInset, right: SAFE_X - reticleInset, rx: -1, ry: 1 },
        { bottom: SAFE_Y - reticleInset, left: SAFE_X - reticleInset, rx: 1, ry: -1 },
        { bottom: SAFE_Y - reticleInset, right: SAFE_X - reticleInset, rx: -1, ry: -1 },
      ].map((corner, idx) => (
        <div
          key={`reticle-${idx}`}
          style={{
            position: "absolute",
            top: corner.top,
            bottom: corner.bottom,
            left: corner.left,
            right: corner.right,
            width: 28,
            height: 28,
            borderTop: corner.ry === 1 ? `2px solid ${secondaryAccent}` : "none",
            borderBottom: corner.ry === -1 ? `2px solid ${secondaryAccent}` : "none",
            borderLeft: corner.rx === 1 ? `2px solid ${secondaryAccent}` : "none",
            borderRight: corner.rx === -1 ? `2px solid ${secondaryAccent}` : "none",
            opacity: 0.78,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

const GeometricEmblem: React.FC<{
  readonly accentColor: string;
  readonly secondaryAccent: string;
}> = ({ accentColor, secondaryAccent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const introSpring = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 130, mass: 0.85 },
  });

  const lockSpring = spring({
    frame: frame - 135,
    fps,
    config: { damping: 18, stiffness: 120, mass: 0.9 },
  });

  // Visible cleanly even at frame 0 (0.68 -> 1.0)
  const emblemScale =
    interpolate(introSpring, [0, 1], [0.68, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(lockSpring, [0, 1], [1, 1.05], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  // Continuous deterministic rotation that locks cleanly at 90deg by frame 179
  const outerRotation = interpolate(frame, [0, 145, 179], [0, 78, 90], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const diamondRotation = interpolate(frame, [0, 60, 145, 179], [0, 45, 45, 90], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const playScale = spring({
    frame: frame - 6,
    fps,
    config: { damping: 14, stiffness: 160, mass: 0.7 },
  });

  const triangleScale = interpolate(playScale, [0, 1], [0.55, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ringDashOffset = interpolate(frame, [0, 45], [220, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: 168,
        height: 168,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${emblemScale})`,
      }}
    >
      <svg width={168} height={168} viewBox="0 0 168 168">
        <defs>
          <linearGradient id="emblemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={secondaryAccent} />
            <stop offset="100%" stopColor={accentColor} />
          </linearGradient>
        </defs>

        {/* Outer precision orbit ring */}
        <g transform={`rotate(${outerRotation} 84 84)`}>
          <circle
            cx={84}
            cy={84}
            r={74}
            fill="none"
            stroke="url(#emblemGrad)"
            strokeWidth={2.5}
            strokeDasharray="360 110"
            strokeDashoffset={ringDashOffset}
            strokeLinecap="round"
          />
          <circle cx={84} cy={10} r={4.5} fill={secondaryAccent} />
          <circle cx={84} cy={158} r={4.5} fill={accentColor} />
        </g>

        {/* Rotating geometric square/diamond frame */}
        <g transform={`rotate(${diamondRotation} 84 84)`}>
          <rect
            x={38}
            y={38}
            width={92}
            height={92}
            rx={16}
            fill="rgba(11, 132, 243, 0.14)"
            stroke="url(#emblemGrad)"
            strokeWidth={3}
          />
        </g>

        {/* Core Remotion-inspired play prism */}
        <g
          transform={`translate(84 84) scale(${triangleScale}) translate(-84 -84)`}
        >
          <polygon
            points="72,61 106,84 72,107"
            fill="#F8FAFC"
            stroke={secondaryAccent}
            strokeWidth={1.5}
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
};

const KineticWord: React.FC<{
  readonly text: string;
  readonly delayFrames: number;
  readonly color: string;
}> = ({ text, delayFrames, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const reveal = spring({
    frame: frame - delayFrames,
    fps,
    config: { damping: 18, stiffness: 150, mass: 0.85 },
  });

  const translateY = interpolate(reveal, [0, 1], [118, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = interpolate(reveal, [0, 0.35, 1], [0, 0.7, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <span
      style={{
        display: "inline-block",
        overflow: "hidden",
        paddingBottom: 10,
        paddingTop: 4,
      }}
    >
      <span
        style={{
          display: "inline-block",
          fontFamily: displayFont,
          fontSize: 118,
          fontWeight: 700,
          lineHeight: 1.04,
          letterSpacing: "-0.035em",
          color,
          opacity,
          transform: `translateY(${translateY}px)`,
        }}
      >
        {text}
      </span>
    </span>
  );
};

const KineticBrandCenterpiece: React.FC<TestMotionProps> = ({
  brandTitle,
  tagline,
  eyebrow,
  accentColor,
  secondaryAccent,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = brandTitle.trim().split(/\s+/);

  // Eyebrow is already emerging at frame 0 so frame 0 has crisp readable label + geometry
  const eyebrowProgress = spring({
    frame: frame + 8,
    fps,
    config: { damping: 20, stiffness: 130 },
  });

  const eyebrowOpacity = interpolate(eyebrowProgress, [0, 1], [0.45, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const eyebrowY = interpolate(eyebrowProgress, [0, 1], [-14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dividerSpring = spring({
    frame: frame - 24,
    fps,
    config: { damping: 20, stiffness: 130, mass: 0.9 },
  });

  const dividerWidth = interpolate(dividerSpring, [0, 1], [0, 760], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const shimmerX = interpolate(frame, [45, 135], [-260, 760], {
    easing: Easing.bezier(0.4, 0, 0.2, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const taglineSpring = spring({
    frame: frame - 34,
    fps,
    config: { damping: 17, stiffness: 140, mass: 0.85 },
  });

  const taglineOpacity = interpolate(taglineSpring, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const taglineY = interpolate(taglineSpring, [0, 1], [28, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const taglineScale = interpolate(taglineSpring, [0, 1], [0.94, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const chips = ["1920×1080 HD", "30 FPS TIMELINE", "DETERMINISTIC ENGINE"];

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE_X,
        right: SAFE_X,
        top: SAFE_Y,
        bottom: SAFE_Y,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Eyebrow pill */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "10px 24px",
          borderRadius: 999,
          backgroundColor: "rgba(15, 23, 42, 0.82)",
          border: `1.5px solid ${secondaryAccent}55`,
          marginBottom: 28,
          opacity: eyebrowOpacity,
          transform: `translateY(${eyebrowY}px)`,
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            backgroundColor: secondaryAccent,
            boxShadow: `0 0 12px ${secondaryAccent}`,
          }}
        />
        <span
          style={{
            fontFamily: monoFont,
            fontSize: 21,
            fontWeight: 600,
            letterSpacing: "0.18em",
            color: "#E2E8F0",
            textTransform: "uppercase",
          }}
        >
          {eyebrow}
        </span>
      </div>

      {/* Geometric brand emblem */}
      <div style={{ marginBottom: 24 }}>
        <GeometricEmblem
          accentColor={accentColor}
          secondaryAccent={secondaryAccent}
        />
      </div>

      {/* Kinetic headline words */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "baseline",
          columnGap: 32,
          rowGap: 8,
          textAlign: "center",
          maxWidth: 1560,
        }}
      >
        {words.map((word, idx) => (
          <KineticWord
            key={`${word}-${idx}`}
            text={word}
            delayFrames={10 + idx * 8}
            color={idx === words.length - 1 && words.length > 1 ? secondaryAccent : "#F8FAFC"}
          />
        ))}
      </div>

      {/* Expanding geometric laser rule with deterministic light sweep */}
      <div
        style={{
          width: dividerWidth,
          height: 4,
          borderRadius: 999,
          backgroundColor: "#1E293B",
          position: "relative",
          overflow: "hidden",
          marginTop: 18,
          marginBottom: 26,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(90deg, ${accentColor}, ${secondaryAccent}, ${accentColor})`,
            opacity: 0.85,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: shimmerX,
            width: 180,
            background:
              "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.92) 50%, rgba(255,255,255,0) 100%)",
          }}
        />
      </div>

      {/* Tagline reveal */}
      <div
        style={{
          opacity: taglineOpacity,
          transform: `translateY(${taglineY}px) scale(${taglineScale})`,
          fontFamily: displayFont,
          fontSize: 52,
          fontWeight: 500,
          letterSpacing: "-0.01em",
          color: "#CBD5E1",
          textAlign: "center",
          marginBottom: 34,
        }}
      >
        {tagline}
      </div>

      {/* Staggered geometric spec badges */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
        }}
      >
        {chips.map((chip, idx) => {
          const chipSpring = spring({
            frame: frame - (48 + idx * 7),
            fps,
            config: { damping: 16, stiffness: 150, mass: 0.8 },
          });

          const chipOpacity = interpolate(chipSpring, [0, 1], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          const chipY = interpolate(chipSpring, [0, 1], [20, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={chip}
              style={{
                padding: "10px 22px",
                borderRadius: 10,
                backgroundColor: "rgba(15, 23, 42, 0.78)",
                border: "1px solid rgba(148, 163, 184, 0.28)",
                fontFamily: monoFont,
                fontSize: 20,
                fontWeight: 500,
                letterSpacing: "0.08em",
                color: "#94A3B8",
                opacity: chipOpacity,
                transform: `translateY(${chipY}px)`,
              }}
            >
              {chip}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const TimelineTelemetryBar: React.FC<{
  readonly accentColor: string;
  readonly secondaryAccent: string;
}> = ({ accentColor, secondaryAccent }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  const progressRatio = interpolate(
    frame,
    [0, durationInFrames - 1],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const paddedFrame = String(frame).padStart(3, "0");
  const seconds = (frame / fps).toFixed(2);
  const phaseLabel =
    frame < 30
      ? "01 // GEOMETRIC INIT"
      : frame < 135
        ? "02 // KINETIC REVEAL"
        : "03 // BRAND LOCK";

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE_X + 48,
        right: SAFE_X + 48,
        bottom: SAFE_Y + 22,
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: monoFont,
          fontSize: 18,
          fontWeight: 500,
          letterSpacing: "0.1em",
          color: "#64748B",
        }}
      >
        <span style={{ color: "#94A3B8" }}>{phaseLabel}</span>
        <span>
          FRAME {paddedFrame} / {durationInFrames - 1} • {seconds}S
        </span>
      </div>

      {/* Progress rail */}
      <div
        style={{
          width: "100%",
          height: 5,
          borderRadius: 999,
          backgroundColor: "rgba(30, 41, 59, 0.9)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progressRatio * 100}%`,
            height: "100%",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${accentColor}, ${secondaryAccent})`,
          }}
        />
      </div>
    </div>
  );
};

export const TestMotion: React.FC<TestMotionProps> = (props) => {
  return (
    <AbsoluteFill>
      <GeometricBackdrop
        accentColor={props.accentColor}
        secondaryAccent={props.secondaryAccent}
      />
      <KineticBrandCenterpiece {...props} />
      <TimelineTelemetryBar
        accentColor={props.accentColor}
        secondaryAccent={props.secondaryAccent}
      />
    </AbsoluteFill>
  );
};
