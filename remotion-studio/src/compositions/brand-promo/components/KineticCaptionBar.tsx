import React from "react";
import type { Caption } from "@remotion/captions";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL_SANS } from "../fonts";
import { SAFE_X } from "../types";

type CaptionPage = {
  readonly startMs: number;
  readonly endMs: number;
  readonly tokens: readonly Caption[];
};

const groupIntoPages = (captions: readonly Caption[]): CaptionPage[] => {
  const pages: CaptionPage[] = [];
  let bucket: Caption[] = [];

  for (const caption of captions) {
    bucket.push(caption);
    if (caption.pageBreakAfter) {
      pages.push({
        startMs: bucket[0].startMs,
        endMs: bucket[bucket.length - 1].endMs,
        tokens: bucket,
      });
      bucket = [];
    }
  }

  if (bucket.length > 0) {
    pages.push({
      startMs: bucket[0].startMs,
      endMs: bucket[bucket.length - 1].endMs,
      tokens: bucket,
    });
  }

  return pages;
};

export const KineticCaptionBar: React.FC<{
  readonly captions: readonly Caption[];
  readonly vermilion: string;
}> = ({ captions, vermilion }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const currentMs = (frame / fps) * 1000;
  const pages = groupIntoPages(captions);
  const activePage = pages.find(
    (page) => currentMs >= page.startMs && currentMs <= page.endMs,
  );

  if (!activePage) {
    return null;
  }

  // Dark scene runs globally from ~158 to ~322 frames
  const isDarkScene = frame >= 158 && frame <= 322;

  const fadeIn = interpolate(
    currentMs,
    [activePage.startMs, activePage.startMs + 200],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const fadeOut = interpolate(
    currentMs,
    [activePage.endMs - 220, activePage.endMs],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const opacity = Math.min(fadeIn, fadeOut);

  const slideY = interpolate(fadeIn, [0, 1], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pillBg = isDarkScene
    ? "rgba(248, 247, 244, 0.94)"
    : "rgba(20, 20, 19, 0.92)";
  const baseText = isDarkScene ? "#57534E" : "#A8A29E";
  const spokenText = isDarkScene ? "#141413" : "#F8F7F4";

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE_X,
        right: SAFE_X,
        bottom: 40,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: pillBg,
          padding: "14px 32px",
          borderRadius: 999,
          boxShadow: isDarkScene
            ? "0 12px 32px rgba(0, 0, 0, 0.35)"
            : "0 12px 28px rgba(20, 20, 19, 0.16)",
          border: `1px solid ${isDarkScene ? "rgba(20,20,19,0.10)" : "rgba(248,247,244,0.12)"}`,
          opacity,
          transform: `translateY(${slideY}px)`,
          maxWidth: 1580,
          textAlign: "center",
          whiteSpace: "nowrap",
        }}
      >
        {activePage.tokens.map((token, idx) => {
          const isCurrent =
            currentMs >= token.startMs && currentMs < token.endMs;
          const isPast = currentMs >= token.endMs;

          return (
            <span
              key={`${token.startMs}-${idx}`}
              style={{
                fontFamily: EDITORIAL_SANS,
                fontSize: 23,
                fontWeight: isCurrent ? 700 : 500,
                letterSpacing: "-0.01em",
                color: isCurrent
                  ? vermilion
                  : isPast
                    ? spokenText
                    : baseText,
              }}
            >
              {token.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
