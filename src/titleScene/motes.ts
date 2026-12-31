import { AdditiveBlending, BufferGeometry, Color, Float32BufferAttribute, Points, ShaderMaterial } from 'three'
import { between, createRandom } from '../scene/world/random'

type Swarm = { count: number; hexes: string[]; from: [number, number, number]; to: [number, number, number]; size: number; rise: number; wander: number; seed: number }

const vertexShader = `
  attribute vec3 tint;
  attribute vec2 rhythm;
  uniform float time;
  uniform float beat;
  uniform float size;
  uniform float rise;
  uniform float wander;
  uniform float lowest;
  uniform float span;
  uniform float viewHeight;
  varying vec3 colour;
  varying float glow;

  void main() {
    vec3 place = position;
    place.y = lowest + mod(position.y - lowest + time * rise * rhythm.y, span);
    place.x += sin(time * 0.6 * rhythm.y + rhythm.x) * wander;
    place.z += cos(time * 0.43 * rhythm.y + rhythm.x * 1.7) * wander;
    float share = (place.y - lowest) / span;
    glow = smoothstep(0.0, 0.12, share) * smoothstep(1.0, 0.6, share) * (0.55 + 0.45 * sin(time * 2.0 * rhythm.y + rhythm.x * 3.0)) * (1.0 + beat * 0.8);
    colour = tint;
    vec4 seen = modelViewMatrix * vec4(place, 1.0);
    gl_PointSize = size * viewHeight / max(-seen.z, 1.0) * (0.7 + rhythm.y * 0.4);
    gl_Position = projectionMatrix * seen;
  }
`

const fragmentShader = `
  varying vec3 colour;
  varying float glow;

  void main() {
    float reach = length(gl_PointCoord - 0.5) * 2.0;
    float soft = pow(max(1.0 - reach, 0.0), 1.6);
    gl_FragColor = vec4(colour * (1.0 + soft * 1.5), soft * glow);
  }
`

export const createMotes = ({ count, hexes, from, to, size, rise, wander, seed }: Swarm) => {
  const random = createRandom(seed)
  const places: number[] = []
  const tints: number[] = []
  const rhythms: number[] = []
  for (let index = 0; index < count; index++) {
    places.push(between(random, from[0], to[0]), between(random, from[1], to[1]), between(random, from[2], to[2]))
    tints.push(...new Color(hexes[index % hexes.length]).toArray())
    rhythms.push(random() * Math.PI * 2, between(random, 0.4, 1.5))
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(places, 3))
  geometry.setAttribute('tint', new Float32BufferAttribute(tints, 3))
  geometry.setAttribute('rhythm', new Float32BufferAttribute(rhythms, 2))
  const uniforms = { time: { value: 0 }, beat: { value: 0 }, size: { value: size }, rise: { value: rise }, wander: { value: wander }, lowest: { value: from[1] }, span: { value: to[1] - from[1] }, viewHeight: { value: 800 } }
  const points = new Points(geometry, new ShaderMaterial({ vertexShader, fragmentShader, uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending }))
  points.frustumCulled = false

  return {
    points,
    fit(viewHeight: number) {
      uniforms.viewHeight.value = viewHeight
    },
    update(elapsed: number, beat: number) {
      uniforms.time.value = elapsed
      uniforms.beat.value = beat
    },
  }
}
