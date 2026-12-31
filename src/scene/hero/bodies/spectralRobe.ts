import { BufferAttribute, BufferGeometry, Color, DoubleSide, DynamicDrawUsage, Mesh, MeshStandardMaterial } from 'three'
import { smoothstep } from '../../../world/maths'
import type { Motion } from './heroBody'

const around = 12
const down = 9
const waist = 1.42
const length = 1.42
const solidShare = 0.6
const tornLengths = [1, 0.66, 0.9, 0.58]

const emptyRobe = () => {
  const geometry = new BufferGeometry()
  const count = around * (down + 1)
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(count * 3), 3).setUsage(DynamicDrawUsage))
  geometry.setAttribute('color', new BufferAttribute(new Float32Array(count * 4), 4))
  const indices: number[] = []
  for (let row = 0; row < down; row++) {
    for (let column = 0; column < around; column++) {
      const next = (column + 1) % around
      const [here, beside, below, across] = [row * around + column, row * around + next, (row + 1) * around + column, (row + 1) * around + next]
      indices.push(here, below, beside, beside, below, across)
    }
  }
  geometry.setIndex(indices)
  return geometry
}

const radiusAt = (fall: number) => 0.3 - Math.sin(Math.min(1, fall * 4) * Math.PI) * 0.03 + fall ** 1.3 * 0.36

export const createSpectralRobe = () => {
  const geometry = emptyRobe()
  const material = new MeshStandardMaterial({ vertexColors: true, flatShading: true, side: DoubleSide, transparent: true, roughness: 0.8 })
  const mesh = new Mesh(geometry, material)
  mesh.frustumCulled = false
  mesh.renderOrder = 7
  const places = geometry.getAttribute('position') as BufferAttribute
  const colours = geometry.getAttribute('color') as BufferAttribute

  return {
    mesh,
    material,
    dye(cloth: string, mist: string) {
      const top = new Color(cloth)
      const bottom = new Color(mist)
      const shade = new Color()
      for (let row = 0; row <= down; row++) {
        const fall = row / down
        for (let column = 0; column < around; column++) {
          shade.lerpColors(top, bottom, smoothstep(0.25, 0.9, fall)).multiplyScalar(column % 2 ? 0.72 : 1.06)
          colours.setXYZW(row * around + column, shade.r, shade.g, shade.b, 1 - smoothstep(solidShare, 1, fall))
        }
      }
      colours.needsUpdate = true
    },
    flow({ effort, turning, nod, elapsed, gust }: Motion) {
      for (let row = 0; row <= down; row++) {
        const fall = row / down
        const trail = fall * fall * (0.12 + effort * 0.7 + gust * 0.7)
        for (let column = 0; column < around; column++) {
          const angle = (column / around) * Math.PI * 2
          const fold = 1 + (column % 2 ? -0.1 : 0.08) * (0.4 + fall)
          const ripple = Math.sin(fall * 6 - elapsed * (3.4 + effort * 4) + angle * 2) * 0.07 * fall
          const radius = radiusAt(fall) * fold + ripple + nod * 0.06 * fall
          const drop = fall * length * (1 - (1 - tornLengths[column % tornLengths.length]) * fall)
          places.setXYZ(
            row * around + column,
            Math.sin(angle) * radius * 1.02 - turning * fall * fall * 0.16,
            waist - drop + trail * 0.28,
            Math.cos(angle) * radius * 0.86 - trail,
          )
        }
      }
      places.needsUpdate = true
    },
  }
}
