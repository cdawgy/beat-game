import { BufferGeometry, Float32BufferAttribute, Mesh, ShaderMaterial, UniformsLib, UniformsUtils } from 'three'
import { noiseShader } from '../scene/world/noiseShader'
import { riverCentre, riverHalfWidth, riverLevel } from './terrainShape'

const segments = 190
const nearest = 0
const farthest = -340

const vertexShader = `
  #include <fog_pars_vertex>
  attribute float across;
  varying float side;
  varying vec3 place;

  void main() {
    side = across;
    place = position;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`

const fragmentShader = `
  #include <fog_pars_fragment>
  uniform float time;
  uniform float beat;
  varying float side;
  varying vec3 place;
  ${noiseShader}

  void main() {
    float flow = smoothNoise(place.xz * vec2(0.55, 0.16) + vec2(0.0, -time * 0.45));
    float far = smoothstep(70.0, 270.0, -place.z);
    vec3 colour = mix(vec3(0.012, 0.035, 0.14), vec3(0.6, 0.18, 0.28), far);
    colour += vec3(0.03, 0.12, 0.3) * smoothstep(0.55, 0.8, flow) * (0.6 + beat * 0.5);
    float glint = smoothstep(0.82, 0.95, smoothNoise(place.xz * vec2(1.3, 0.5) - vec2(time * 0.3, time * 0.9)));
    colour += vec3(1.3, 0.9, 0.75) * glint * (0.35 + far * 0.8);
    colour += vec3(0.08, 0.45, 0.6) * smoothstep(0.76, 1.0, abs(side)) * (0.2 + beat * 0.25);
    gl_FragColor = vec4(colour, 1.0);
    #include <fog_fragment>
  }
`

const ribbon = () => {
  const positions: number[] = []
  const across: number[] = []
  const indices: number[] = []
  for (let segment = 0; segment <= segments; segment++) {
    const z = nearest + (farthest - nearest) * (segment / segments)
    for (const side of [-1, 1]) {
      positions.push(riverCentre(z) + side * riverHalfWidth(z) * 1.35, riverLevel, z)
      across.push(side)
    }
    if (segment === segments) continue
    const first = segment * 2
    indices.push(first, first + 1, first + 2, first + 2, first + 1, first + 3)
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('across', new Float32BufferAttribute(across, 1))
  geometry.setIndex(indices)
  return geometry
}

export const createRiver = () => {
  const uniforms = { ...UniformsUtils.clone(UniformsLib.fog), time: { value: 0 }, beat: { value: 0 } }
  const mesh = new Mesh(ribbon(), new ShaderMaterial({ vertexShader, fragmentShader, uniforms, fog: true }))
  return {
    mesh,
    update(elapsed: number, beat: number) {
      uniforms.time.value = elapsed
      uniforms.beat.value = beat
    },
  }
}
