import { AdditiveBlending, Color, CylinderGeometry, DoubleSide, Mesh, ShaderMaterial } from 'three'

const height = 30

const vertexShader = `
  varying float along;
  varying float facing;

  void main() {
    along = uv.y;
    vec4 seen = modelViewMatrix * vec4(position, 1.0);
    facing = abs(dot(normalize(normalMatrix * vec3(normal.x, 0.0, normal.z)), normalize(-seen.xyz)));
    gl_Position = projectionMatrix * seen;
  }
`

const fragmentShader = `
  uniform vec3 colour;
  uniform float strength;
  varying float along;
  varying float facing;

  void main() {
    float fade = smoothstep(0.04, 0.4, along) * (1.0 - along);
    gl_FragColor = vec4(colour, fade * facing * facing * strength);
  }
`

export const createCone = () => {
  const uniforms = { colour: { value: new Color() }, strength: { value: 0 } }
  const geometry = new CylinderGeometry(0.2, 1, 1, 16, 1, true).translate(0, 0.5, 0)
  const mesh = new Mesh(geometry, new ShaderMaterial({ vertexShader, fragmentShader, uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide }))
  mesh.renderOrder = 8
  mesh.frustumCulled = false

  return {
    mesh,
    shine(x: number, y: number, z: number, radius: number, colour: Color, strength: number) {
      mesh.visible = strength > 0.005
      mesh.position.set(x, y, z)
      mesh.scale.set(radius, height, radius)
      uniforms.strength.value = strength
      uniforms.colour.value.copy(colour)
    },
  }
}
