import type { Anatomy } from '../../scene/hero/anatomy'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { WeaponLook } from '../../scene/items/itemLooks'
import { assemble, spinning } from '../../scene/items/model'
import { positioned } from '../../scene/items/positioned'
import { createTidalHorn } from './effect'
import { curledHorn, currentRibbon, divineShell, maelstrom, seaShell, tidalHorn } from './model'

const hornAtTheHip = ({ anatomy, isEvolved }: Wearing): Piece[] => [
  { object: positioned(curledHorn(isEvolved ? divineShell : seaShell), [-0.86, 1.02, -0.34], isEvolved ? 0.56 : 0.5, [0.25, Math.PI + 0.35, 0]), parent: anatomy.body },
]

const whirlpoolBelow = ({ aura }: Anatomy): Piece[] => {
  const level = (radius: number, y: number, thickness: number, speed: number) => spinning(assemble([], [], ...[0, 1, 2].map((arm) => currentRibbon(radius, arm * 2.1, y, thickness))), speed)
  return [{ object: assemble([], [], level(1.05, 0.22, 1, -0.5), level(1.35, 0.6, 1.25, -0.38), level(1.68, 1.05, 1.1, -0.28)), parent: aura }]
}

export const look: WeaponLook = { model: tidalHorn, divineModel: maelstrom, worn: hornAtTheHip, ascended: whirlpoolBelow, effect: createTidalHorn }
