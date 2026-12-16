import { Bloom, EffectComposer, Noise, Vignette } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';

export default function Effects() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={0.95}
        luminanceThreshold={0.32}
        luminanceSmoothing={0.25}
        mipmapBlur
        radius={0.72}
      />
      <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.55} />
      <Vignette eskil={false} offset={0.28} darkness={0.85} />
    </EffectComposer>
  );
}
