import { Color, Group, Mesh, PlaneGeometry, ShaderMaterial } from 'three'
import { noiseShader } from '../scene/world/noiseShader'
import { plainsLevel } from './composition'

export type Veil = { width: number; height: number; colour: string; strength: number; drift: number; puffiness: number }

const vertexShader = `
  varying vec2 onVeil;
  varying vec2 world;

  void main() {
    onVeil = uv;
    vec4 placed = modelMatrix * vec4(position, 1.0);
    world = placed.xy;
    gl_Position = projectionMatrix * viewMatrix * placed;
  }
`

const fragmentShader = `
  uniform float time;
  uniform float beat;
  uniform float strength;
  uniform float drift;
  uniform float puffiness;
  uniform vec3 colour;
  varying vec2 onVeil;
  varying vec2 world;
  ${noiseShader}

  void main() {
    vec2 at = world * vec2(0.035, 0.13) + vec2(time * drift, 0.0);
    float cloud = smoothNoise(at) * 0.65 + smoothNoise(at * 2.3 - time * drift) * 0.35;
    float shape = mix(1.0, smoothstep(0.28, 0.72, cloud), puffiness);
    float fade = smoothstep(0.0, 0.3, onVeil.y) * smoothstep(1.0, 0.35, onVeil.y) * smoothstep(0.0, 0.18, onVeil.x) * smoothstep(1.0, 0.82, onVeil.x);
    gl_FragColor = vec4(colour * (1.0 + beat * 0.08), shape * fade * strength);
  }
`

export const createVeilBank = () => {
  const clock = { time: { value: 0 }, beat: { value: 0 } }
  const hang = ({ width, height, colour, strength, drift, puffiness }: Veil) => {
    const uniforms = { ...clock, strength: { value: strength }, drift: { value: drift }, puffiness: { value: puffiness }, colour: { value: new Color(colour) } }
    const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms, transparent: true, depthWrite: false })
    return new Mesh(new PlaneGeometry(width, height), material)
  }
  return {
    hang,
    update(elapsed: number, beat: number) {
      clock.time.value = elapsed
      clock.beat.value = beat
    },
  }
}

export type VeilBank = ReturnType<typeof createVeilBank>

const layers: [number, number, string, number][] = [
  [-64, 9, '#6a3a9a', 0.3],
  [-132, 13, '#a84c8c', 0.42],
  [-195, 17, '#c8607a', 0.45],
  [-292, 24, '#d8707a', 0.55],
]

export const createValleyHaze = ({ hang }: VeilBank) => {
  const group = new Group()
  layers.forEach(([depth, height, colour, strength], index) => {
    const mesh = hang({ width: 900, height, colour, strength, drift: 0.05 + index * 0.012, puffiness: 0.75 })
    mesh.position.set(0, plainsLevel + height * 0.3, depth)
    group.add(mesh)
  })
  return group
}
