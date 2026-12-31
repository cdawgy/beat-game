import { AdditiveBlending, Color, Mesh, PlaneGeometry, ShaderMaterial } from 'three'
import { terrainShader } from '../terrain/drape'
import { terrainUniforms } from '../terrain/heightTexture'

const vertexShader = `
  ${terrainShader}
  varying vec2 spot;

  void main() {
    spot = position.xz * 2.0;
    gl_Position = drapedPosition(position);
  }
`

const fragmentShader = `
  uniform vec3 colour;
  uniform float filled;
  uniform float brightness;
  varying vec2 spot;

  void main() {
    float away = length(spot);
    if (away > 1.0) discard;
    float turn = atan(spot.x, -spot.y) / 6.2831853 + 0.5;
    float charged = step(turn, filled);
    float rim = smoothstep(0.82, 0.85, away) * smoothstep(1.0, 0.97, away);
    float ticks = step(0.35, fract(turn * 32.0));
    float wash = charged * 0.16 * (0.4 + away);
    float alpha = rim * (0.28 * ticks + charged * 0.72) + wash + 0.04;
    gl_FragColor = vec4(mix(colour * 0.75, colour * 1.4, charged), alpha * brightness);
  }
`

export const createGroundRing = (hex: string, x: number, z: number, radius: number, lift = 0.3) => {
  const uniforms = { ...terrainUniforms, colour: { value: new Color(hex) }, filled: { value: 0 }, brightness: { value: 1 } }
  const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending })
  const mesh = new Mesh(new PlaneGeometry(1, 1, 32, 32).rotateX(-Math.PI / 2), material)
  mesh.position.set(x, lift, z)
  mesh.scale.set(radius * 2, 1, radius * 2)
  mesh.renderOrder = 4
  mesh.frustumCulled = false
  return { mesh, uniforms }
}
