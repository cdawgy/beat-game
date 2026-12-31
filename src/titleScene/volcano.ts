import { AdditiveBlending, Color, Group, Mesh, PlaneGeometry, ShaderMaterial } from 'three'
import { noiseShader } from '../scene/world/noiseShader'
import { createGlowMaterial, createLandMaterial, facetedSurface } from './meshes'
import { mountainGeometry } from './peak'
import { valueNoise } from './terrainShape'

export const craterHeight = 46

const radius = 74
const crown = 9
const basalt = new Color('#2c0f24')
const scorched = new Color('#6c1a20')

const lavaStream = (angle: number, seed: number) => {
  const steps = 16
  const hot = new Color('#ffa020')
  const cooling = new Color('#8a1408')
  return facetedSurface(1, steps, (column, row) => {
    const down = row / steps
    const share = 1 - down * (0.55 + valueNoise(seed, 2) * 0.35)
    const wander = angle + (valueNoise(row * 0.35, seed) - 0.5) * 0.24
    const reach = (crown + (radius - crown) * (1 - share) ** 1.55) * 1.05 + 1.5
    const width = (column - 0.5) * (0.9 + down * 3) * (1 - down ** 6)
    return {
      place: [Math.sin(wander) * reach + Math.cos(wander) * width, share * craterHeight, Math.cos(wander) * reach - Math.sin(wander) * width],
      colour: hot.clone().lerp(cooling, down),
    }
  })
}

const vertexShader = `
  varying vec2 onColumn;

  void main() {
    onColumn = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const plumeShader = `
  uniform float time;
  uniform float beat;
  varying vec2 onColumn;
  ${noiseShader}

  void main() {
    float spread = 0.12 + onColumn.y * 0.34;
    float wander = (smoothNoise(vec2(onColumn.y * 3.0 - time * 0.12, 4.0)) - 0.5) * onColumn.y * 0.5;
    float across = abs(onColumn.x - 0.5 - wander - onColumn.y * 0.14) / spread;
    float billow = smoothNoise(onColumn * vec2(6.0, 9.0) - vec2(0.0, time * 0.5)) * 0.6 + smoothNoise(onColumn * vec2(13.0, 17.0) - vec2(0.0, time * 0.8)) * 0.4;
    float body = smoothstep(1.0, 0.2, across + (0.5 - billow) * 0.9) * smoothstep(1.0, 0.45, onColumn.y);
    vec3 colour = mix(vec3(1.5, 0.42, 0.08) * (1.0 + beat * 0.3), vec3(0.14, 0.04, 0.13), smoothstep(0.0, 0.34, onColumn.y));
    gl_FragColor = vec4(colour, body * 0.85);
  }
`

const glowShader = `
  uniform float beat;
  varying vec2 onColumn;

  void main() {
    float reach = length((onColumn - 0.5) * vec2(1.0, 1.5)) * 2.0;
    float glow = pow(max(1.0 - reach, 0.0), 2.0);
    gl_FragColor = vec4(1.0, 0.32, 0.06, glow * (0.6 + beat * 0.3));
  }
`

export const createVolcano = () => {
  const group = new Group()
  const material = createLandMaterial()
  material.emissive.set('#1c0618')
  const cone = new Mesh(mountainGeometry({ radius, height: craterHeight, crown, seed: 23, lift: [0, 0] }, (share) => (share > 0.78 ? scorched : basalt)), material)
  const lavaMaterial = createGlowMaterial(1.5)
  lavaMaterial.fog = false
  const streams = [-0.75, -0.1, 0.55, 1.05].map((angle, index) => new Mesh(lavaStream(angle, index * 3 + 1), lavaMaterial))
  const uniforms = { time: { value: 0 }, beat: { value: 0 } }
  const plume = new Mesh(new PlaneGeometry(60, 66), new ShaderMaterial({ vertexShader, fragmentShader: plumeShader, uniforms, transparent: true, depthWrite: false }))
  plume.position.set(0, craterHeight + 31, -6)
  const glow = new Mesh(new PlaneGeometry(52, 36), new ShaderMaterial({ vertexShader, fragmentShader: glowShader, uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending }))
  glow.position.set(0, craterHeight, 12)
  group.add(cone, ...streams, plume, glow)

  return {
    group,
    update(elapsed: number, beat: number) {
      uniforms.time.value = elapsed
      uniforms.beat.value = beat
    },
  }
}
