import { Color } from 'three'

export const createTideUniforms = (shallow: string, deep: string, foam: string) => ({
  water: { value: 0 },
  coming: { value: 0 },
  creep: { value: 0 },
  seconds: { value: 0 },
  beat: { value: 0 },
  waterColour: { value: new Color(shallow).lerp(new Color(deep), 0.3) },
  foamColour: { value: new Color(foam) },
})

export const tideFragment = `
  #include <fog_pars_fragment>
  uniform float creep;
  uniform float seconds;
  uniform float beat;
  uniform vec3 waterColour;
  uniform vec3 foamColour;
  varying vec2 onTile;
  varying vec2 place;
  varying float wet;
  varying float shore;

  float speckle(vec2 spot) {
    return fract(sin(dot(floor(spot), vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    if (wet > 0.5) {
      float ripple = sin(place.x * 0.7 + seconds * 1.3 + sin(place.y * 0.4)) * sin(place.y * 0.9 - seconds);
      float crest = smoothstep(0.7, 0.95, ripple);
      float edge = shore * smoothstep(0.6, 0.85, length(onTile));
      float foamed = max(crest * (0.35 + beat * 0.25), edge * (0.65 + beat * 0.25));
      gl_FragColor = vec4(mix(waterColour, foamColour, foamed), 0.6 + foamed * 0.3);
    } else {
      float fleck = step(speckle(place * 2.2 + floor(seconds * 2.0) * 0.13), 0.18 + creep * 0.5);
      float rim = smoothstep(0.7, 0.9, length(onTile)) * 0.3;
      gl_FragColor = vec4(foamColour, max(fleck * (0.4 + creep * 0.4 + beat * 0.2), rim * creep));
    }
    #include <fog_fragment>
  }
`
