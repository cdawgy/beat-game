import { cone, part, tube } from '../../scene/creatures/parts'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { RelicLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { gem, glyph, orbit, shard } from '../../scene/items/pieces'

const mirrorShard = () => [shard(0.2, '#d9b3ff', 1.05), part(gem(0.09), '#ffffff', { at: [0.02, 0.08, 0.06], stretch: [0.6, 1.6, 0.5] })]

const mirrorRune = () =>
  assemble(
    [
      part(tube(0.6, 0.72, 1.6, 6), '#8d86a8', { stretch: [1, 1, 0.35] }),
      part(cone(0.6, 0.34, 6), '#8d86a8', { at: [0, 0.97, 0], stretch: [1, 1, 0.35] }),
    ],
    [
      part(tube(0.4, 0.48, 1.24, 6), '#b58cf0', { at: [0, 0, 0.1], stretch: [1, 1, 0.35] }),
      ...glyph(0.62, '#ffffff', [-0.08, 0, 0.3], 1.1),
    ],
    orbit(3, 0.98, () => mirrorShard(), 0.18, 0.1),
  )

const mirrors = ({ anatomy, mastery }: Wearing): Piece[] => [{ object: orbit(3 + Math.round(mastery * 2), 1.45, () => mirrorShard(), -0.14, 1.7), parent: anatomy.aura }]

export const look: RelicLook = { model: mirrorRune, worn: mirrors }
