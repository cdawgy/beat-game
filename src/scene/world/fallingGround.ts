import { Color, DataTexture, RedFormat, UnsignedByteType, Vector2, Vector4, type Material } from 'three'
import { currentSettings } from '../../profile/profile'
import type { Climb } from '../../world/climb/climbClock'
import { wavesOfIslands, wavesPerIsland } from '../../world/climb/climbMap'
import { barsOfSummitWarning } from '../../world/climb/summitCrumble'
import { easeToward } from '../../world/maths'
import type { RealmMap } from '../../world/realmMap'
import type { Frame } from '../frame'
import type { Falling } from '../looks/look'

export const secondsToFall = 1.1

type Manner = { stagger: number; slab: number; plunge: number; drift: number; tilt: number; shrink: number; rise: number; fadesFrom: number; blaze: number; mark: number; thinsWhenWarned: number }

const manners: Record<Falling, Manner> = {
  steps: { stagger: 0.6, slab: 2.2, plunge: 38, drift: 0, tilt: 0.5, shrink: 0, rise: 0, fadesFrom: 0.7, blaze: 0, mark: 0, thinsWhenWarned: 0 },
  thinning: { stagger: 0.3, slab: 2.2, plunge: 1.6, drift: 0, tilt: 0, shrink: 0.8, rise: 0, fadesFrom: 0, blaze: 0, mark: 0, thinsWhenWarned: 0.4 },
  struck: { stagger: 0.22, slab: 7, plunge: 46, drift: 0.8, tilt: 0.9, shrink: 0, rise: 0, fadesFrom: 0.75, blaze: 0.6, mark: 1, thinsWhenWarned: 0 },
  shards: { stagger: 0.3, slab: 2.2, plunge: 9, drift: 3.4, tilt: 1.2, shrink: 0.35, rise: 0.8, fadesFrom: 0.4, blaze: 0, mark: 0, thinsWhenWarned: 0 },
  dissolving: { stagger: 0.35, slab: 2.2, plunge: 0, drift: 0, tilt: 0, shrink: 0.45, rise: 1.8, fadesFrom: 0, blaze: 1, mark: 0, thinsWhenWarned: 0.12 },
}

const nothingFalls = () => {
  const texture = new DataTexture(new Uint8Array(1), 1, 1, RedFormat, UnsignedByteType)
  texture.needsUpdate = true
  return texture
}

export const fallUniforms = {
  fallWaves: { value: nothingFalls() },
  fallGrid: { value: new Vector2(1, 1) },
  fallNow: { value: new Vector4() },
  fallMotion: { value: new Vector4() },
  fallForm: { value: new Vector4() },
  fallLight: { value: new Vector4() },
  fallComfort: { value: new Vector4() },
  fallCracks: { value: new Vector2() },
  fallColour: { value: new Color() },
  litPath: { value: new Vector2() },
}

export const fallVertexShader = `
  uniform sampler2D fallWaves;
  uniform vec2 fallGrid;
  uniform vec4 fallNow;
  uniform vec4 fallMotion;
  uniform vec4 fallForm;
  uniform vec4 fallComfort;
  varying float fallFade;

  float fallHash(vec2 seed) {
    return fract(sin(dot(seed, vec2(41.3, 289.1))) * 43758.5453);
  }

  float fallWaveAt(vec2 place) {
    vec2 cell = floor(place / fallGrid.x + fallGrid.y * 0.5);
    if (cell.x < 0.0 || cell.y < 0.0 || cell.x >= fallGrid.y || cell.y >= fallGrid.y) return 0.0;
    return floor(texelFetch(fallWaves, ivec2(cell), 0).r * 255.0 + 0.5);
  }

  float fallProgress(float wave, float chance) {
    if (wave < 0.5 || wave > fallNow.x + 0.5) return 0.0;
    if (wave < fallNow.x - 0.5) return 1.0;
    return clamp((fallNow.y - chance * fallMotion.x) / (${secondsToFall.toFixed(2)} - fallMotion.x), 0.0, 1.0);
  }

  vec3 fallMoved(vec3 world, vec3 anchor, float wave) {
    vec2 slab = floor(anchor.xz / fallForm.z);
    float chance = fallHash(slab);
    float turn = fallHash(slab.yx + 3.7);
    float progress = fallProgress(wave, chance);
    fallFade = progress;
    vec3 offset = world - anchor;
    if (fallComfort.x < 0.5) {
      if (abs(wave - fallNow.z) < 0.5) {
        float tremble = fallNow.w * (0.03 + fallNow.w * 0.06);
        float own = fallHash(anchor.xz) * 40.0;
        anchor += vec3(sin(fallComfort.z * 47.0 + own), sin(fallComfort.z * 61.0 + own * 0.4) * 0.6, cos(fallComfort.z * 53.0 + own * 0.8)) * tremble;
      }
      float eased = progress * progress;
      vec3 axis = vec3(cos(turn * 6.283), 0.0, sin(turn * 6.283));
      float angle = eased * fallMotion.w * (fallHash(anchor.xz + 1.3) * 1.4 + 0.3) * sign(chance - 0.5);
      offset = offset * cos(angle) + cross(axis, offset) * sin(angle) + axis * dot(axis, offset) * (1.0 - cos(angle));
      offset *= 1.0 - fallForm.x * progress;
      anchor.y += fallForm.y * progress - fallMotion.y * eased;
      anchor.xz += axis.xz * fallMotion.z * progress;
    }
    if (progress >= 1.0) return vec3(anchor.x, anchor.y - 400.0, anchor.z);
    return anchor + offset;
  }
`

export const fallFragmentShader = `
  uniform vec4 fallNow;
  uniform vec4 fallLight;
  uniform vec4 fallComfort;
  varying float fallFade;

  float fallDither(vec2 pixel) {
    return fract(52.9829189 * fract(dot(pixel, vec2(0.06711056, 0.00583715))));
  }

  void fallAway(float thinned) {
    float gone = max(thinned, fallComfort.x > 0.5 ? fallFade : smoothstep(fallLight.x, 1.0, fallFade));
    if (gone > 0.001 && fallDither(gl_FragCoord.xy) <= gone) discard;
  }
`

const fallingProjection = `
  vec4 mvPosition = vec4(transformed, 1.0);
  vec4 fallAnchor = vec4(0.0, 0.0, 0.0, 1.0);
  #ifdef USE_INSTANCING
    mvPosition = instanceMatrix * mvPosition;
    fallAnchor = instanceMatrix * fallAnchor;
  #endif
  fallAnchor = modelMatrix * fallAnchor;
  vec4 fallPlaced = modelMatrix * mvPosition;
  fallPlaced.xyz = fallMoved(fallPlaced.xyz, fallAnchor.xyz, fallWaveAt(fallAnchor.xz));
  mvPosition = viewMatrix * fallPlaced;
  gl_Position = projectionMatrix * mvPosition;
`

export const fallWithTheGround = <Standing extends Material>(material: Standing) => {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, fallUniforms)
    shader.vertexShader = `${fallVertexShader}${shader.vertexShader}`.replace('#include <project_vertex>', fallingProjection)
    shader.fragmentShader = `${fallFragmentShader}${shader.fragmentShader}`.replace('void main() {', 'void main() {\nfallAway(0.0);')
  }
  material.customProgramCacheKey = () => 'falls-with-the-ground'
  return material
}

const crackFront = ({ island, phase, phaseShare }: Climb) => island * wavesPerIsland + (phase === 'holding' ? 0 : phase === 'cracking' ? phaseShare * wavesPerIsland : wavesPerIsland)

const barsIntoPhase = (phaseShare: number, bars: number) => phaseShare * bars

const warningOf = (climb: Climb, isClimbing: boolean, barPosition: number) => {
  const next = climb.wavesFallen + 1
  if (climb.summitFallsAtBar !== null) return { wave: next, share: Math.min(1, Math.max(0.2, 1 - (climb.summitFallsAtBar - barPosition) / (barsOfSummitWarning + 1))) }
  const isLastBarOfCracking = climb.phase === 'cracking' && barsIntoPhase(climb.phaseShare, wavesPerIsland) >= wavesPerIsland - 1
  const isDue = isClimbing && next <= (climb.island + 1) * wavesPerIsland && (climb.phase === 'falling' || isLastBarOfCracking)
  return isDue ? { wave: next, share: Math.max(0.15, barPosition - Math.floor(barPosition)) } : { wave: 0, share: 0 }
}

export const createFallingGround = (map: RealmMap, falling: Falling) => {
  const { stagger, slab, plunge, drift, tilt, shrink, rise, fadesFrom, blaze, mark, thinsWhenWarned } = manners[falling]
  const waves = new DataTexture(map.climb?.fallsInWave ?? new Uint8Array(map.cellsAcross ** 2), map.cellsAcross, map.cellsAcross, RedFormat, UnsignedByteType)
  waves.needsUpdate = true
  fallUniforms.fallWaves.value.dispose()
  fallUniforms.fallWaves.value = waves
  fallUniforms.fallGrid.value.set(map.cellSize, map.cellsAcross)
  fallUniforms.fallMotion.value.set(stagger, plunge, drift, tilt)
  fallUniforms.fallLight.value.set(fadesFrom, blaze, mark, thinsWhenWarned)
  let wavesShown = -1
  let secondsSinceFall = secondsToFall
  let pathGlow = 0

  return {
    update({ battle, barPosition, palette, elapsed, seconds }: Frame) {
      const { climb, quest } = battle
      if (!climb) return
      const { reducedMotion, flashStrength } = currentSettings()
      if (climb.wavesFallen !== wavesShown) secondsSinceFall = climb.wavesFallen === wavesShown + 1 ? 0 : secondsToFall
      wavesShown = climb.wavesFallen
      secondsSinceFall += seconds
      const isClimbing = !quest.isComplete
      const warning = warningOf(climb, isClimbing, barPosition)
      const isPathLit = isClimbing && climb.phase !== 'holding'
      pathGlow = easeToward(pathGlow, isPathLit ? 1 : 0, 3, seconds)
      const isSummitCracking = climb.summitFallsAtBar !== null
      fallUniforms.fallNow.value.set(climb.wavesFallen, secondsSinceFall, warning.wave, warning.share)
      fallUniforms.fallForm.value.set(shrink, rise, slab, 0)
      fallUniforms.fallComfort.value.set(reducedMotion ? 1 : 0, flashStrength, elapsed % 600, 0)
      fallUniforms.fallCracks.value.set(
        isSummitCracking ? climb.wavesFallen + warning.share : isClimbing ? crackFront(climb) : wavesOfIslands,
        isSummitCracking ? warning.share : climb.phase === 'cracking' ? climb.phaseShare : climb.phase === 'falling' ? 1 : 0,
      )
      fallUniforms.fallColour.value.copy(palette[0]).lerp(palette[2], 0.25)
      fallUniforms.litPath.value.set(isPathLit ? climb.island + 1 : fallUniforms.litPath.value.x, pathGlow)
    },
  }
}
