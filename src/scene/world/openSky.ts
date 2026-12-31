import { Color, Group, Mesh, PlaneGeometry, ShaderMaterial, UniformsLib, UniformsUtils } from 'three'
import type { RealmMap } from '../../world/realmMap'
import type { Frame } from '../frame'
import type { Look, OpenSky } from '../looks/look'
import { boundsOf } from '../terrain/bounds'
import { noiseShader } from './noiseShader'

const floorLevel = -46
const hazeBegins = 72
const hazeIsFull = 128
const layers = [
  { level: -13, scale: 0.05, drift: 0.016, cover: 0.34, lightness: 0.95, thickness: 0.5 },
  { level: -24, scale: 0.034, drift: 0.01, cover: 0.44, lightness: 0.6, thickness: 0.7 },
  { level: -35, scale: 0.024, drift: 0.006, cover: 0.56, lightness: 0.32, thickness: 0.85 },
]

export const skyOf = ({ sky, atmosphere, theme }: Look): OpenSky => {
  if (sky) return sky
  const haze = new Color(atmosphere.road.background)
  const depths = haze.clone().lerp(new Color(theme.backdrop.deep), 0.5).multiplyScalar(0.3)
  const clouds = haze.clone().lerp(new Color('#ffffff'), 0.4)
  return { depths: `#${depths.getHexString()}`, haze: `#${haze.getHexString()}`, clouds: `#${clouds.getHexString()}` }
}

const vertexShader = `
  varying vec2 place;
  varying float distanceAway;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    place = world.xz;
    vec4 seen = viewMatrix * world;
    distanceAway = length(seen.xyz);
    gl_Position = projectionMatrix * seen;
  }
`

const fragmentShader = `
  uniform float seconds;
  uniform vec3 fogColor;
  uniform vec3 depths;
  uniform vec3 clouds;
  uniform vec4 layer;
  uniform float lightness;
  varying vec2 place;
  varying float distanceAway;
  ${noiseShader}

  void main() {
    float haze = smoothstep(${hazeBegins.toFixed(1)}, ${hazeIsFull.toFixed(1)}, distanceAway);
  #if IS_FLOOR
    float mottle = smoothNoise(place * 0.018 + seconds * 0.004) * 0.6 + smoothNoise(place * 0.06) * 0.4;
    vec3 colour = depths * (0.75 + mottle * 0.6);
    gl_FragColor = vec4(mix(colour, fogColor, haze), 1.0);
  #else
    vec2 drifting = place * layer.x + vec2(seconds * layer.y, seconds * layer.y * 0.3);
    float billow = smoothNoise(drifting) * 0.55 + smoothNoise(drifting * 2.6 - seconds * layer.y) * 0.3 + smoothNoise(drifting * 6.1) * 0.15;
    float body = smoothstep(layer.z, layer.z + 0.2, billow);
    float crest = smoothstep(layer.z + 0.12, layer.z + 0.34, billow);
    vec3 colour = mix(depths, clouds, lightness * (0.55 + crest * 0.45));
    gl_FragColor = vec4(mix(colour, fogColor, haze), body * layer.w * (1.0 - haze * 0.6));
  #endif
  }
`

export const createOpenSky = (map: RealmMap, look: Look) => {
  const { west, east, north, south } = boundsOf(map)
  const sky = skyOf(look)
  const shared = { seconds: { value: 0 }, depths: { value: new Color(sky.depths) }, clouds: { value: new Color(sky.clouds) } }
  const sheet = new PlaneGeometry(east - west + 260, south - north + 260).rotateX(-Math.PI / 2)
  const materials: ShaderMaterial[] = []
  const lay = (level: number, isFloor: boolean, uniforms: object, order: number) => {
    const material = new ShaderMaterial({
      vertexShader, fragmentShader, fog: true, transparent: !isFloor, depthWrite: isFloor,
      uniforms: { ...UniformsUtils.clone(UniformsLib.fog), ...shared, layer: { value: [0, 0, 0, 0] }, lightness: { value: 0 }, ...uniforms },
      defines: { IS_FLOOR: isFloor ? 1 : 0 },
    })
    materials.push(material)
    const mesh = new Mesh(sheet, material)
    mesh.position.set((west + east) / 2, level, (north + south) / 2)
    mesh.renderOrder = order
    return mesh
  }
  const group = new Group().add(
    lay(floorLevel, true, {}, -8),
    ...layers.map(({ level, scale, drift, cover, lightness, thickness }, index) => lay(level, false, { layer: { value: [scale, drift, cover, thickness] }, lightness: { value: lightness } }, index - 7)),
  )
  return {
    group,
    update({ elapsed }: Frame) {
      shared.seconds.value = elapsed
    },
  }
}
