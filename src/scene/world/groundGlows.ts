import { AdditiveBlending, Color, InstancedMesh, Matrix4, PlaneGeometry, ShaderMaterial } from 'three'
import { terrainShader } from '../terrain/drape'
import { terrainUniforms } from '../terrain/heightTexture'

export type GroundGlow = { x: number; z: number; radius: number; hex: string; height?: number }

const vertexShader = `
  ${terrainShader}
  varying vec2 onDisc;
  varying vec3 colour;

  void main() {
    onDisc = position.xz * 2.0;
    colour = instanceColor;
    gl_Position = drapedPosition(position);
  }
`

const fragmentShader = `
  uniform float brightness;
  varying vec2 onDisc;
  varying vec3 colour;

  void main() {
    float fade = max(0.0, 1.0 - length(onDisc));
    gl_FragColor = vec4(colour, fade * fade * brightness);
  }
`

export const createGroundGlows = (glows: GroundGlow[]) => {
  const uniforms = { ...terrainUniforms, brightness: { value: 0.3 } }
  const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending })
  const mesh = new InstancedMesh(new PlaneGeometry(1, 1, 16, 16).rotateX(-Math.PI / 2), material, glows.length)
  mesh.frustumCulled = false
  mesh.visible = glows.length > 0
  const matrix = new Matrix4()
  const colour = new Color()

  const move = (index: number, x: number, z: number, radius: number, height = 0.3) => {
    mesh.setMatrixAt(index, matrix.makeScale(radius * 2, 1, radius * 2).setPosition(x, height, z))
    mesh.instanceMatrix.needsUpdate = true
  }

  const tint = (index: number, wanted: Color) => {
    mesh.setColorAt(index, wanted)
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }

  glows.forEach(({ x, z, radius, hex, height }, index) => {
    move(index, x, z, radius, height)
    tint(index, colour.set(hex))
  })
  return { mesh, uniforms, move, tint }
}
