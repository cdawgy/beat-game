import { Color, Mesh, PlaneGeometry, ShaderMaterial, UniformsLib, UniformsUtils } from 'three'
import type { RealmMap } from '../../world/realmMap'
import type { Daybreak } from '../looks/look'
import type { Frame } from '../frame'
import { boundsOf } from '../terrain/bounds'
import { dawnShare } from './daybreak'
import { noiseShader } from './noiseShader'
import type { Backdrop } from './themes'

const kinds = ['earth', 'clouds', 'lava']

const vertexShader = `
  #include <fog_pars_vertex>
  varying vec2 place;

  void main() {
    place = (modelMatrix * vec4(position, 1.0)).xz;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`

const fragmentShader = `
  #include <fog_pars_fragment>
  uniform float seconds;
  uniform float beatPulse;
  uniform vec3 deep;
  uniform vec3 bright;
  varying vec2 place;
  ${noiseShader}

  void main() {
  #if KIND == 1
    vec2 drifting = place * 0.07 + vec2(seconds * 0.09, seconds * 0.02);
    float billow = smoothNoise(drifting) * 0.6 + smoothNoise(drifting * 2.7 - seconds * 0.05) * 0.3 + smoothNoise(drifting * 6.0) * 0.1;
    vec3 colour = mix(deep, bright, smoothstep(0.36, 0.72, billow));
  #elif KIND == 2
    vec2 flowing = place * 0.11 + vec2(sin(place.y * 0.05 + seconds * 0.3), seconds * 0.12);
    float churn = smoothNoise(flowing) * 0.65 + smoothNoise(flowing * 3.0 + seconds * 0.2) * 0.35;
    float vein = 1.0 - smoothstep(0.0, 0.13, abs(churn - 0.5));
    float wave = pow(0.5 + 0.5 * sin(place.x * 0.16 + place.y * 0.09 - seconds * 1.1 + churn * 5.0), 6.0);
    vec3 colour = mix(deep * (0.35 + churn * 0.5), bright, vein * 0.7 + wave * 0.35);
    colour *= 0.85 + beatPulse * 0.2;
  #else
    float mottle = smoothNoise(place * 0.13) * 0.7 + smoothNoise(place * 0.9) * 0.3;
    vec3 colour = mix(deep, bright, mottle);
  #endif
    gl_FragColor = vec4(colour, 1.0);
    #include <fog_fragment>
  }
`

export const createBackdrop = (map: RealmMap, backdrop: Backdrop, daybreak?: Daybreak) => {
  const { west, east, north, south } = boundsOf(map)
  const uniforms = {
    ...UniformsUtils.clone(UniformsLib.fog),
    seconds: { value: 0 },
    beatPulse: { value: 0 },
    deep: { value: new Color(backdrop.deep) },
    bright: { value: new Color(backdrop.bright) },
  }
  const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms, fog: true, defines: { KIND: kinds.indexOf(backdrop.kind) } })
  const mesh = new Mesh(new PlaneGeometry(east - west + 200, south - north + 200).rotateX(-Math.PI / 2), material)
  mesh.position.set((west + east) / 2, backdrop.level, (north + south) / 2)
  const day = daybreak && { deep: new Color(daybreak.backdrop.deep), bright: new Color(daybreak.backdrop.bright) }
  return {
    mesh,
    update({ elapsed, beatPulse, battle, barPosition }: Frame) {
      if (daybreak && day) {
        const share = dawnShare(battle, barPosition, daybreak.bars)
        uniforms.deep.value.set(backdrop.deep).lerp(day.deep, share)
        uniforms.bright.value.set(backdrop.bright).lerp(day.bright, share)
      }
      uniforms.seconds.value = elapsed
      uniforms.beatPulse.value = beatPulse
    },
  }
}
