import { AdditiveBlending, Color, CylinderGeometry, DoubleSide, Mesh, ShaderMaterial } from 'three'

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
    float fade = pow(1.0 - along, 1.2) * smoothstep(0.0, 0.05, along);
    gl_FragColor = vec4(colour, fade * facing * facing * strength);
  }
`

export const createLightColumn = (hex: string, radius: number, height = 24) => {
  const uniforms = { colour: { value: new Color(hex) }, strength: { value: 0.4 } }
  const geometry = new CylinderGeometry(radius * 1.3, radius, height, 16, 1, true).translate(0, height / 2, 0)
  const mesh = new Mesh(geometry, new ShaderMaterial({ vertexShader, fragmentShader, uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide }))
  mesh.renderOrder = 8
  mesh.frustumCulled = false
  return {
    mesh,
    shine(strength: number, colour?: Color) {
      mesh.visible = strength > 0.01
      uniforms.strength.value = strength
      if (colour) uniforms.colour.value.copy(colour)
    },
  }
}
