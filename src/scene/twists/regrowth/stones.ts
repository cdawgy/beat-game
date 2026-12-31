import { Color, DodecahedronGeometry, Group, InstancedMesh, Matrix4, MeshBasicMaterial, MeshLambertMaterial, OctahedronGeometry } from 'three'
import type { Point } from '../../../world/maths'
import { fieldReach, shareOfPart, shareToBloom, strip, type Field } from '../../../world/twists/regrowth/fields'
import { groundHeight } from '../../terrain/ground'
import { hashAt } from '../../world/random'

const ringStones = 18
const sideStep = 6
const dull = new Color('#9a96a6')
const dark = new Color('#4a4756')

type Stone = Point & { part: number }

const ringOf = ({ centre }: Field): Stone[] =>
  Array.from({ length: ringStones }, (_, stone) => {
    const angle = (stone / ringStones) * Math.PI * 2
    return { x: centre.x + Math.sin(angle) * fieldReach, z: centre.z + Math.cos(angle) * fieldReach, part: 0 }
  })

const sidesOf = ({ centre }: Field): Stone[] => {
  const { halfWidth, halfLength, parts } = strip
  const rows = (halfLength * 2) / sideStep
  const sides = Array.from({ length: rows + 1 }, (_, row) => row * sideStep - halfLength).flatMap((along) =>
    [-halfWidth, halfWidth].map((aside) => ({ x: centre.x + aside, z: centre.z + along, part: Math.min(parts - 1, Math.floor((along + halfLength) / ((halfLength * 2) / parts))) })),
  )
  const ends = [0, 1, 2, 3].map((end) => ({ x: centre.x, z: centre.z - halfLength + (end * halfLength * 2) / parts, part: Math.min(parts - 1, end) }))
  return [...sides, ...ends]
}

export const createStones = (fields: Field[]) => {
  const stones = fields.flatMap((field) => (field.isStrip ? sidesOf(field) : ringOf(field)).map((stone) => ({ ...stone, field })))
  const count = Math.max(1, stones.length)
  const bodies = new InstancedMesh(new DodecahedronGeometry(0.75), new MeshLambertMaterial({ flatShading: true }), count)
  const lights = new InstancedMesh(new OctahedronGeometry(0.34), new MeshBasicMaterial(), count)
  const matrix = new Matrix4()
  const colour = new Color()
  const shown: number[] = []

  stones.forEach(({ x, z }, index) => {
    const tall = 1.3 + hashAt(x, z) * 0.9
    const y = groundHeight(x, z)
    bodies.setMatrixAt(index, matrix.makeRotationY(hashAt(z, x) * 6).scale({ x: 1.05, y: tall, z: 0.75 } as never).setPosition(x, y + tall * 0.45, z))
    lights.setMatrixAt(index, matrix.makeScale(0.8, 0.6, 0.8).setPosition(x, y + tall * 1.15, z))
  })
  bodies.count = lights.count = stones.length
  bodies.computeBoundingSphere()
  lights.computeBoundingSphere()

  return {
    group: new Group().add(bodies, lights),
    update(sheet: Uint8Array, palette: [Color, Color, Color]) {
      let hasChanged = false
      stones.forEach(({ field, part }, index) => {
        const of = field.parts[part]
        const share = of.isBloomed ? 2 : Math.min(1, Math.round((shareOfPart(of, sheet) / shareToBloom) * 8) / 8)
        if (shown[index] === share) return
        shown[index] = share
        hasChanged = true
        bodies.setColorAt(index, colour.copy(dull).lerp(palette[1], Math.min(1, share) * 0.6))
        if (share === 2) lights.setColorAt(index, colour.copy(palette[2]).multiplyScalar(1.5))
        else lights.setColorAt(index, colour.copy(dark).lerp(palette[1], share).multiplyScalar(0.8 + share * 0.6))
      })
      if (!hasChanged) return
      bodies.instanceColor!.needsUpdate = true
      lights.instanceColor!.needsUpdate = true
    },
  }
}
