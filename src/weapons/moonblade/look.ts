import type { Anatomy } from '../../scene/hero/anatomy'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { WeaponLook } from '../../scene/items/itemLooks'
import { positioned } from '../../scene/items/positioned'
import { createMoonblade } from './effect'
import { eclipse, eclipseDisc, moonblade } from './model'

const crescentBehindTheWaist = ({ anatomy, isEvolved, buildModel }: Wearing): Piece[] => [
  { object: positioned(buildModel(), [0.05, 1.2, -0.78], isEvolved ? 0.86 : 0.96, [0, 0, -1.75]), parent: anatomy.body },
]

const darkSunBehind = ({ body }: Anatomy): Piece[] => [{ object: positioned(eclipseDisc(0.92), [0, 1.75, -1.02], 1, [-0.35, 0, 0]), parent: body }]

export const look: WeaponLook = { model: moonblade, divineModel: eclipse, worn: crescentBehindTheWaist, ascended: darkSunBehind, effect: createMoonblade }
