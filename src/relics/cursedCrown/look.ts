import { arc, part, tube } from '../../scene/creatures/parts'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { RelicLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { gem, gold } from '../../scene/items/pieces'
import { taperedPath } from '../../scene/items/relicShapes'

const cursedCrown = () => {
  const points = [0, 1, 2, 3, 4, 5, 6, 7]
  const around = (index: number, radius: number) => [Math.sin((index / 8) * Math.PI * 2) * radius, Math.cos((index / 8) * Math.PI * 2) * radius] as const
  return assemble(
    [
      part(tube(0.8, 0.7, 0.42, 8), '#6a3f9e', { at: [0, -0.45, 0] }),
      part(arc(0.74, 0.08, Math.PI * 2, 8), gold, { at: [0, -0.66, 0], turn: [Math.PI / 2, 0, 0] }),
      part(arc(0.82, 0.07, Math.PI * 2, 8), gold, { at: [0, -0.24, 0], turn: [Math.PI / 2, 0, 0] }),
      part(tube(0.72, 0.72, 0.04, 8), '#0d0714', { at: [0, -0.23, 0] }),
      ...points.flatMap((index) => {
        const [x, z] = around(index, 0.78)
        const [tipX, tipZ] = around(index, index % 2 ? 0.94 : 1.12)
        const [bendX, bendZ] = around(index, 1.02)
        const height = index % 2 ? 0.26 : 0.86
        return taperedPath([[x, -0.3, z], [index % 2 ? tipX : bendX, height * 0.45, index % 2 ? tipZ : bendZ], [index % 2 ? tipX : tipX * 0.82, height, index % 2 ? tipZ : tipZ * 0.82]], 0.2, 0.015, index % 2 ? '#5a3488' : '#7c4cb8', 4)
      }),
    ],
    points.flatMap((index) => {
      const [x, z] = around(index, 0.8)
      return [part(gem(index % 2 ? 0.09 : 0.16), index % 2 ? '#ff7ae0' : '#d95cff', { at: [x, -0.45, z], stretch: [1, 1.3, 1], glow: 1.35 })]
    }),
  )
}

const crown = ({ anatomy, mastery }: Wearing): Piece[] => {
  const ornament = cursedCrown()
  ornament.scale.set(0.53 + mastery * 0.05, 0.42 + mastery * 0.34, 0.53 + mastery * 0.05)
  ornament.position.set(0, 0.62 + mastery * 0.2, -0.12)
  ornament.rotation.x = -0.12
  return [{ object: ornament, parent: anatomy.head }]
}

export const look: RelicLook = { model: cursedCrown, worn: crown }
