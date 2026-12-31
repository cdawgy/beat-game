import { AdditiveBlending, Color, Group, Mesh, PlaneGeometry, ShaderMaterial } from 'three'
import { innerShare, mostLights, outerShare, type Lights } from './lights'

const reach = 420
const beforeEveryGlow = -1000
const night = '#04030b'
const morningGold = '#ffc870'
const mostGold = 0.14

const vertexShader = `
  varying vec2 place;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    place = world.xz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

const fragmentShader = `
  uniform vec3 lights[${mostLights}];
  uniform vec3 colour;
  uniform float depth;
  varying vec2 place;

  void main() {
    float light = 0.0;
    for (int index = 0; index < ${mostLights}; index++) {
      float radius = lights[index].z;
      if (radius <= 0.0) break;
      light = max(light, 1.0 - smoothstep(radius * ${innerShare.toFixed(2)}, radius * ${outerShare.toFixed(2)}, distance(place, lights[index].xy)));
    }
    float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
    gl_FragColor = vec4(colour, clamp(depth * (1.0 - light) + grain * 0.008, 0.0, 1.0));
  }
`

export const createDarkness = (lights: Lights) => {
  const geometry = new PlaneGeometry(reach, reach).rotateX(-Math.PI / 2)
  const shadeUniforms = { lights: { value: lights.places }, colour: { value: new Color(night) }, depth: { value: 0 } }
  const shade = new Mesh(geometry, new ShaderMaterial({ vertexShader, fragmentShader, uniforms: shadeUniforms, transparent: true, depthTest: false, depthWrite: false }))
  const goldUniforms = { lights: { value: lights.places }, colour: { value: new Color(morningGold) }, depth: { value: 0 } }
  const gold = new Mesh(geometry.clone(), new ShaderMaterial({ vertexShader, fragmentShader: `uniform vec3 colour; uniform float depth; void main() { gl_FragColor = vec4(colour, depth); }`, uniforms: goldUniforms, transparent: true, depthTest: false, depthWrite: false, blending: AdditiveBlending }))
  const group = new Group().add(shade, gold)
  group.renderOrder = beforeEveryGlow
  shade.frustumCulled = gold.frustumCulled = false

  return {
    group,
    update(x: number, height: number, z: number, depth: number, morning: number) {
      group.position.set(x, height + 1, z)
      shadeUniforms.depth.value = depth
      shade.visible = depth > 0.002
      goldUniforms.depth.value = morning * mostGold
      gold.visible = morning > 0.002
    },
  }
}
