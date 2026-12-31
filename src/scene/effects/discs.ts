import { AdditiveBlending, DynamicDrawUsage, InstancedBufferAttribute, NormalBlending, PlaneGeometry, ShaderMaterial, type Blending, type Color } from 'three'
import { terrainShader } from '../terrain/drape'
import { terrainUniforms } from '../terrain/heightTexture'
import { createInstances } from './instances'

const vertexShader = `
  ${terrainShader}
  attribute vec3 discStyle;
  varying vec3 style;
  varying vec3 tint;
  varying vec2 spot;

  void main() {
    style = discStyle;
    tint = instanceColor;
    spot = position.xz * 2.0;
    gl_Position = drapedPosition(position);
  }
`

const fragmentShader = `
  varying vec3 style;
  varying vec3 tint;
  varying vec2 spot;

  void main() {
    float fromCentre = length(spot);
    if (fromCentre > 1.0) discard;
    float edgeAlpha = style.x;
    float fillAlpha = style.y;
    float edgeWidth = style.z;
    float edge = smoothstep(1.0 - edgeWidth, 1.0 - edgeWidth * 0.35, fromCentre) * (1.0 - smoothstep(0.97, 1.0, fromCentre));
    float fill = fillAlpha * (0.35 + 0.65 * fromCentre * fromCentre);
    gl_FragColor = vec4(tint, clamp(edge * edgeAlpha + fill, 0.0, 1.0));
  }
`

type Disc = { x: number; z: number; y: number; radius: number; colour: Color; edgeAlpha: number; fillAlpha: number; edgeWidth: number }

const segments = 20

export const createDiscs = (capacity: number, blending: Blending = AdditiveBlending) => {
  const geometry = new PlaneGeometry(1, 1, segments, segments).rotateX(-Math.PI / 2)
  const styles = new InstancedBufferAttribute(new Float32Array(capacity * 3), 3).setUsage(DynamicDrawUsage)
  geometry.setAttribute('discStyle', styles)
  const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms: terrainUniforms, transparent: true, depthWrite: false, blending })
  const discs = createInstances(geometry, material, capacity, true)
  discs.mesh.renderOrder = blending === NormalBlending ? 2 : 3

  return {
    mesh: discs.mesh,
    begin: discs.begin,
    add({ x, z, y, radius, colour, edgeAlpha, fillAlpha, edgeWidth }: Disc) {
      const index = discs.add({ x, y, z, scaleX: radius * 2, scaleY: 1, scaleZ: radius * 2, colour })
      if (index >= 0) styles.setXYZ(index, edgeAlpha, fillAlpha, edgeWidth)
    },
    commit() {
      discs.commit()
      styles.needsUpdate = true
    },
  }
}
