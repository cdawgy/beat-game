import { AdditiveBlending, Color, CylinderGeometry, DoubleSide, InstancedBufferAttribute, InstancedMesh, Matrix4, ShaderMaterial } from 'three'
import { placeBySight, plainsLevel, type Spot } from './composition'

type Beam = Spot & { hex: string; width: number; strength: number }

const beamHeight = 92

const beams: Beam[] = [
  { bearing: -0.82, distance: 250, hex: '#5a4cff', width: 1, strength: 0.45 },
  { bearing: -0.46, distance: 170, hex: '#2fd8e8', width: 0.8, strength: 0.6 },
  { bearing: -0.17, distance: 116, hex: '#ff3cc8', width: 0.7, strength: 1 },
  { bearing: -0.03, distance: 124, hex: '#30f0d0', width: 0.6, strength: 0.85 },
  { bearing: 0.14, distance: 160, hex: '#ffb038', width: 0.7, strength: 0.8 },
  { bearing: 0.36, distance: 200, hex: '#ff3cc8', width: 0.9, strength: 0.9 },
  { bearing: 0.73, distance: 109, hex: '#40ff98', width: 1.1, strength: 1.15 },
  { bearing: 0.62, distance: 180, hex: '#8a58ff', width: 0.9, strength: 0.9 },
  { bearing: 0.92, distance: 140, hex: '#30c8ff', width: 0.8, strength: 1 },
]

const vertexShader = `
  attribute vec3 tint;
  attribute vec2 rhythm;
  uniform float time;
  uniform float barPosition;
  varying float along;
  varying float facing;
  varying float strength;
  varying vec3 colour;

  void main() {
    along = position.y / ${beamHeight.toFixed(1)};
    colour = tint;
    float phase = rhythm.x;
    float turn = step(0.5, fract((floor(barPosition * 4.0) + floor(phase)) * 0.5));
    strength = rhythm.y * (0.75 + turn * 0.5);
    vec4 placed = instanceMatrix * vec4(position, 1.0);
    float sway = sin(time * 0.33 + phase) * 0.6 + sin(barPosition * 3.14159 + phase * 2.0) * 0.4;
    placed.x += sway * along * 15.0;
    vec4 seen = modelViewMatrix * placed;
    vec3 seenNormal = normalize(normalMatrix * vec3(normal.x, 0.0, normal.z));
    facing = abs(dot(seenNormal, normalize(-seen.xyz)));
    gl_Position = projectionMatrix * seen;
  }
`

const fragmentShader = `
  uniform float brightness;
  varying float along;
  varying float facing;
  varying float strength;
  varying vec3 colour;

  void main() {
    float fade = pow(1.0 - along, 1.6) * smoothstep(0.0, 0.015, along);
    float core = pow(facing, 3.0);
    vec3 lit = mix(colour, vec3(1.0), pow(1.0 - along, 8.0) * 0.5);
    gl_FragColor = vec4(lit, fade * core * brightness * strength);
  }
`

export const createBeams = () => {
  const geometry = new CylinderGeometry(4.6, 0.5, beamHeight, 16, 6, true).translate(0, beamHeight / 2, 0)
  geometry.setAttribute('tint', new InstancedBufferAttribute(new Float32Array(beams.flatMap(({ hex }) => new Color(hex).toArray())), 3))
  geometry.setAttribute('rhythm', new InstancedBufferAttribute(new Float32Array(beams.flatMap(({ strength }, index) => [index * 1.7, strength])), 2))
  const uniforms = { time: { value: 0 }, barPosition: { value: 0 }, brightness: { value: 0.3 } }
  const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide })
  const mesh = new InstancedMesh(geometry, material, beams.length)
  mesh.frustumCulled = false
  const matrix = new Matrix4()

  return {
    mesh,
    arrange(aspect: number) {
      beams.forEach((beam, index) => {
        const { x, z } = placeBySight(beam, aspect)
        mesh.setMatrixAt(index, matrix.makeScale(beam.width, 1, beam.width).setPosition(x, plainsLevel, z))
      })
      mesh.instanceMatrix.needsUpdate = true
    },
    update(elapsed: number, barPosition: number, beat: number, energy: number) {
      uniforms.time.value = elapsed
      uniforms.barPosition.value = barPosition
      uniforms.brightness.value = 0.24 + energy * 0.14 + beat * (0.18 + energy * 0.16)
    },
  }
}
