"use client";

import { DepthOfField, EffectComposer, Vignette } from "@react-three/postprocessing";

type Props = {
  enabled: boolean;
  focus: number;
};

export function JourneyPostFX({ enabled, focus }: Props) {
  if (!enabled) return null;
  return (
    <EffectComposer enableNormalPass={false} multisampling={0}>
      <DepthOfField
        focusDistance={focus}
        focalLength={0.028}
        bokehScale={1.6}
        height={480}
      />
      <Vignette eskil={false} offset={0.22} darkness={0.38} />
    </EffectComposer>
  );
}
