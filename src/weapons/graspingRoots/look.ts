import { bothSides, boulder, part, type Triple } from '../../scene/creatures/parts'
import type { Anatomy } from '../../scene/hero/anatomy'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { WeaponLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { gem, gold, whiteGold } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'
import { limb } from '../../scene/items/shapes'
import { createGraspingRoots } from './effect'
import { graspingRoots, leaf, rootCoil, worldTree } from './model'

const rootsOverTheShoulders = ({ anatomy, isEvolved, mastery }: Wearing): Piece[] => {
  const bark = isEvolved ? gold : '#8f6335'
  const leafColour = isEvolved ? '#a6ea6a' : '#7fd84f'
  const growth = 1 + mastery * 0.25
  const branches = assemble(
    bothSides((side) => {
      const reach = (x: number, y: number, z: number): Triple => [side * (0.5 + x * growth), 1.55 + y * growth, z]
      return [
        part(limb([[side * 0.2, 1.1, -0.5], [side * 0.45, 1.5, -0.4], reach(0.12, 0.12, -0.1), reach(0.42, 0.18, 0.05), reach(0.62, 0.45, 0)], [0.12, 0.13, 0.13, 0.09, 0.02], 5, 12), bark),
        part(limb([reach(0.2, 0.14, -0.02), reach(0.3, 0.45, -0.1), reach(0.22, 0.72, -0.12)], [0.09, 0.06, 0.01], 5, 5), bark),
        leaf(reach(0.62, 0.42, 0.02), 0.34, -side * 0.9, leafColour),
        leaf(reach(0.22, 0.68, -0.1), 0.32, side * 0.2, leafColour),
        leaf(reach(0.4, 0.2, 0.12), 0.26, -side * 1.7, '#a6ea6a'),
      ]
    }),
    bothSides((side) => [part(gem(0.09), '#9dff62', { at: [side * 0.62, 1.74, 0.12], glow: 1.3 })]),
  )
  const shins = anatomy.legs.map((leg) => ({ object: positioned(assemble([rootCoil(0.24, 0.6, 0.06, bark)]), [0, -0.66, 0.02]), parent: leg }))
  return [{ object: branches, parent: anatomy.body }, ...shins]
}

const canopy: { at: Triple; size: number; colour: string }[] = [
  { at: [1.55, 2.5, -0.95], size: 0.42, colour: '#58b84a' },
  { at: [1.2, 3.1, -1.1], size: 0.44, colour: '#7fd84f' },
  { at: [0.55, 3.4, -1.25], size: 0.4, colour: '#ffcf4a' },
  { at: [1.75, 1.85, -0.85], size: 0.28, colour: '#ffcf4a' },
]

const boughsOfTheWorldTree = ({ body }: Anatomy): Piece[] => {
  const mirrored = ([x, y, z]: Triple, side: number): Triple => [x * side, y, z]
  const tree = assemble(
    bothSides((side) => [
      part(limb(([[0.12, 0.9, -0.6], [0.42, 1.5, -0.75], [0.95, 2.1, -0.9], [1.2, 2.95, -1.1]] as Triple[]).map((spot) => mirrored(spot, side)), [0.16, 0.15, 0.11, 0.04], 5, 9), whiteGold),
      part(limb(([[0.7, 1.85, -0.82], [1.2, 2.1, -0.88], [1.55, 2.4, -0.95]] as Triple[]).map((spot) => mirrored(spot, side)), [0.1, 0.08, 0.03], 5, 5), whiteGold),
      part(limb(([[0.75, 1.9, -0.85], [0.72, 2.6, -1.05], [0.55, 3.25, -1.2]] as Triple[]).map((spot) => mirrored(spot, side)), [0.09, 0.07, 0.03], 5, 5), whiteGold),
      ...canopy.map(({ at, size, colour }) => part(boulder(size), colour, { at: mirrored(at, side), stretch: [1.15, 0.7, 0.9] })),
    ]),
    bothSides((side) => ([[1.5, 2.12, -0.75], [1.05, 2.72, -0.8], [0.62, 3.02, -0.95], [1.85, 1.6, -0.75]] as Triple[]).map((spot) => part(gem(0.08), '#ffe88a', { at: mirrored(spot, side), stretch: [1, 1.5, 1], glow: 1.3 }))),
  )
  return [{ object: tree, parent: body }]
}

export const look: WeaponLook = { model: graspingRoots, divineModel: worldTree, worn: rootsOverTheShoulders, ascended: boughsOfTheWorldTree, effect: createGraspingRoots }
