import { BufferAttribute, BufferGeometry, Color, DoubleSide, DynamicDrawUsage, Mesh, MeshStandardMaterial } from 'three'
import type { Outfit } from '../scene/hero/bodies/wandererOutfits'

const across = 9
const down = 13

const emptyCloth = () => {
  const geometry = new BufferGeometry()
  const count = (across + 1) * (down + 1)
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(count * 3), 3).setUsage(DynamicDrawUsage))
  geometry.setAttribute('color', new BufferAttribute(new Float32Array(count * 3), 3))
  const indices: number[] = []
  for (let row = 0; row < down; row++) {
    for (let column = 0; column < across; column++) {
      const first = row * (across + 1) + column
      const below = first + across + 1
      indices.push(first, below, first + 1, first + 1, below, below + 1)
    }
  }
  geometry.setIndex(indices)
  return geometry
}

export const createWindCloak = () => {
  const geometry = emptyCloth()
  const material = new MeshStandardMaterial({ vertexColors: true, flatShading: true, side: DoubleSide, roughness: 0.85 })
  const mesh = new Mesh(geometry, material)
  mesh.frustumCulled = false
  const places = geometry.getAttribute('position') as BufferAttribute
  const colours = geometry.getAttribute('color') as BufferAttribute
  let length = 1.45

  return {
    mesh,
    wear({ cloak, trim }: Outfit, rank: number) {
      length = 1.45 + rank * 0.08
      const cloth = new Color(cloak)
      const edge = new Color(trim)
      material.emissive.copy(cloth).multiplyScalar(0.07)
      for (let row = 0; row <= down; row++) {
        for (let column = 0; column <= across; column++) {
          const colour = row >= down - 1 ? edge : cloth.clone().multiplyScalar(column % 3 === 0 ? 0.82 : 1)
          colours.setXYZ(row * (across + 1) + column, colour.r, colour.g, colour.b)
        }
      }
      colours.needsUpdate = true
    },
    wave(time: number, gust: number) {
      for (let row = 0; row <= down; row++) {
        const fall = row / down
        for (let column = 0; column <= across; column++) {
          const side = (column / across) * 2 - 1
          const ripple = Math.sin(fall * 7 - time * 5.2 + side * 1.9) * 0.16 * fall
          const flutter = Math.sin(fall * 13 - time * 9 - side * 3) * 0.06 * fall
          const stream = 0.1 + fall * fall * (0.95 + gust * 0.3)
          places.setXYZ(
            row * (across + 1) + column,
            side * (0.4 + fall * 0.55) - fall * fall * (0.45 + gust * 0.2) + ripple * 0.5,
            -fall * length + fall * fall * (0.42 + gust * 0.16) + flutter,
            -stream - ripple - flutter - (1 - side * side) * 0.14 * (1 - fall * 0.5),
          )
        }
      }
      places.needsUpdate = true
    },
  }
}
