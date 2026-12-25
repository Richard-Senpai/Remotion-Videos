import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import {
  AbsoluteFill,
  Track,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND_PROMO_CAPTIONS } from "./captions";
import { KineticCaptionBar } from "./components/KineticCaptionBar";
import { CtaScene } from "./scenes/CtaScene";
import { HookScene } from "./scenes/HookScene";
import { PillarsScene } from "./scenes/PillarsScene";
import { ProofScene } from "./scenes/ProofScene";
import type { BrandPromoProps } from "./types";

const AmbientBedTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const volume = interpolate(
    frame,
    [0, 30, durationInFrames - 40, durationInFrames - 1],
    [0, 0.34, 0.34, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <Audio
      name="Ambient editorial bed"
      src={staticFile("assets/brand-promo/ambient-bed.mp3")}
      volume={volume}
    />
  );
};

export const BrandPromo: React.FC<BrandPromoProps> = (props) => {
  // Exact 600-frame timeline:
  // 165 + 180 + 165 + 135 - (15 + 15 + 15) = 645 - 45 = 600 frames (20.00s @ 30 fps)
  return (
    <AbsoluteFill style={{ backgroundColor: props.paperBg }}>
      <TransitionSeries>
        <TransitionSeries.Sequence name="Scene 1 — Hook" durationInFrames={165}>
          <HookScene {...props} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 15 })}
        />

        <TransitionSeries.Sequence name="Scene 2 — Pillars" durationInFrames={180}>
          <PillarsScene {...props} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: 15 })}
        />

        <TransitionSeries.Sequence name="Scene 3 — Proof" durationInFrames={165}>
          <ProofScene {...props} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />

        <TransitionSeries.Sequence name="Scene 4 — Closing CTA" durationInFrames={135}>
          <CtaScene {...props} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Word-synced editorial captions */}
      <KineticCaptionBar
        captions={BRAND_PROMO_CAPTIONS}
        vermilion={props.vermilion}
      />

      {/* Ambient music bed (isolated frame subscription for smooth fades) */}
      <AmbientBedTrack />

      {/* Transition Whooshes Track */}
      <Track name="Transition SFX">
        <Audio
          name="Transition 1 Whoosh"
          src={staticFile("assets/brand-promo/whoosh-transition.wav")}
          from={148}
          durationInFrames={18}
          volume={0.55}
        />
        <Audio
          name="Transition 2 Whoosh"
          src={staticFile("assets/brand-promo/whoosh-transition.wav")}
          from={313}
          durationInFrames={18}
          volume={0.55}
        />
        <Audio
          name="Transition 3 Whoosh"
          src={staticFile("assets/brand-promo/whoosh-transition.wav")}
          from={463}
          durationInFrames={18}
          volume={0.5}
        />
      </Track>

      {/* Accent Chimes & Closing Resolve Track */}
      <Track name="Accent SFX">
        <Audio
          name="Opening Chime"
          src={staticFile("assets/brand-promo/pillar-chime.wav")}
          from={8}
          durationInFrames={24}
          volume={0.45}
        />
        <Audio
          name="Pillar 01 Chime"
          src={staticFile("assets/brand-promo/pillar-chime.wav")}
          from={164}
          durationInFrames={24}
          volume={0.38}
        />
        <Audio
          name="Pillar 02 Chime"
          src={staticFile("assets/brand-promo/pillar-chime.wav")}
          from={192}
          durationInFrames={24}
          volume={0.4}
        />
        <Audio
          name="Pillar 03 Chime"
          src={staticFile("assets/brand-promo/pillar-chime.wav")}
          from={220}
          durationInFrames={24}
          volume={0.42}
        />
        <Audio
          name="Proof Metric Chime"
          src={staticFile("assets/brand-promo/pillar-chime.wav")}
          from={344}
          durationInFrames={24}
          volume={0.42}
        />
        <Audio
          name="CTA Resolve Chord"
          src={staticFile("assets/brand-promo/cta-resolve.wav")}
          from={478}
          durationInFrames={80}
          volume={0.62}
        />
      </Track>
    </AbsoluteFill>
  );
};
