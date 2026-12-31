import { Group } from 'three'
import { bothSides, box, part, type Triple } from '../../scene/creatures/parts'
import type { Anatomy } from '../../scene/hero/anatomy'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { WeaponLook } from '../../scene/items/itemLooks'
import { assemble, floating } from '../../scene/items/model'
import { gem, gold } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'
import { limb } from '../../scene/items/shapes'
import { createBoneFlute } from './effect'
import { boneFlute, danseMacabre, flute, skull } from './model'
import { goldenSpirit, paleSpirit, spirit } from './spirit'

const fluteAtTheBelt = ({ anatomy, isEvolved }: Wearing): Piece[] => {
  const pipe = assemble(isEvolved ? flute('#fff6de', gold, gold, '#6a3fb0') : flute('#f1e4c2', '#dcc796', '#b2413a', '#4a2f2a'))
  const ghosts = (isEvolved ? [-1, 1] : [1]).map((side) => {
    const haunt = positioned(new Group(), [side * 0.95, 0.95, -0.85])
    haunt.add(positioned(spirit(1, side < 0 ? goldenSpirit : paleSpirit, side), [0, 0, 0], 0.4))
    return { object: floating(haunt, 0.18, side * 2), parent: anatomy.body }
  })
  return [{ object: positioned(pipe, [0.4, 1, 0.56], 0.42, [0, -0.25, 0.55]), parent: anatomy.body }, ...ghosts]
}

const ivory = '#dcc797'

const boneArmour = ({ body }: Anatomy): Piece[] => {
  const ribs = [1.02, 1.2, 1.38, 1.56].flatMap((y, index) =>
    bothSides((side) => {
      const width = 0.5 - Math.abs(index - 2) * 0.03
      const path: Triple[] = [[side * width, y + 0.12, -0.12], [side * (width + 0.05), y + 0.08, 0.18], [side * 0.34, y, 0.46], [side * 0.06, y - 0.05, 0.56]]
      return [part(limb(path, [0.045, 0.06, 0.055, 0.045], 5, 7), ivory)]
    }),
  )
  const cage = assemble([...ribs, part(box(0.13, 0.78, 0.1), gold, { at: [0, 1.26, 0.56], turn: [-0.08, 0, 0] })], [part(gem(0.12), '#7dffd6', { at: [0, 1.36, 0.64], glow: 1.3 })])
  const shoulders = [-1, 1].map((side) => positioned(skull('#e6d5a6', '#7dffd6'), [side * 0.68, 1.74, 0.06], 0.78, [-0.15, side * 0.4, 0]))
  return [cage, ...shoulders].map((object) => ({ object, parent: body }))
}

export const look: WeaponLook = { model: boneFlute, divineModel: danseMacabre, worn: fluteAtTheBelt, ascended: boneArmour, effect: createBoneFlute }
