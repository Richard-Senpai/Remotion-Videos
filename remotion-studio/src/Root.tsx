import React from "react";
import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { TestMotion } from "./TestMotion";

export const RemotionRoot: React.FC = () => {
  return (
    <>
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
