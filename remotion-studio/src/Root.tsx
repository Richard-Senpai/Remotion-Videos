import React from "react";
import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { TestMotion } from "./TestMotion";
import { BrandPromo } from "./compositions/brand-promo/BrandPromo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BrandPromo"
        component={BrandPromo}
        durationInFrames={600}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          brandName: "REMOTION STUDIO",
          issueStamp: "ISSUE 01 — MOTION AS CODE",
          hookLineTop: "Craft Motion",
          hookLineAccent: "That Moves.",
          hookSubcopy:
            "Studio-grade brand films engineered as reusable, frame-accurate React systems.",
          tagline: "Design Systems in Motion",
          ctaLabel: "START BUILDING",
          ctaUrl: "remotion.dev",
          quoteText: "Every frame behaves like a print poster in motion.",
          quoteAuthor: "EDITORIAL MOTION SYSTEM",
          paperBg: "#F8F7F4",
          paperAlt: "#EFECE5",
          inkPrimary: "#141413",
          inkMuted: "#57534E",
          darkBg: "#121211",
          vermilion: "#E63926",
        }}
      />
      <Composition
        id="TestMotion"
        component={TestMotion}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          brandTitle: "REMOTION STUDIO",
          tagline: "Motion As Code",
          eyebrow: "PROGRAMMATIC VIDEO ENGINE",
          accentColor: "#0B84F3",
          secondaryAccent: "#38BDF8",
        }}
      />
      <MyComposition />
    </>
  );
};
