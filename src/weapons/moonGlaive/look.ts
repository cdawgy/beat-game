import { Group } from 'three'
import type { Anatomy } from '../../scene/hero/anatomy'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { WeaponLook } from '../../scene/items/itemLooks'
import { assemble, floating, spinning } from '../../scene/items/model'
import { orbit, ring } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'
import { createMoonGlaive } from './effect'
import { crescentMoon, divineGlaive, lunarCyclone, moonGlaive, spinningGlaive } from './model'

const glaiveAtTheRight = ({ anatomy, isEvolved }: Wearing): Piece[] => {
  const holder = positioned(new Group(), [-1.6, 2.15, -0.1], isEvolved ? 0.44 : 0.46, [-0.6, 0, 0])
  holder.add(spinning(isEvolved ? divineGlaive() : spinningGlaive(), -0.35, 'z'))
  return [{ object: floating(holder, 0.1, 2), parent: anatomy.body }]
}

const moonsAroundTheWaist = ({ aura }: Anatomy): Piece[] => {
  const moons = orbit(6, 1.45, (index) => [crescentMoon(index % 2 ? 0.2 : 0.32, index % 2 ? '#8fdcff' : '#ffd97a', 1.05)], 0.24, 0.85)
  moons.add(assemble([], [ring(1.45, 0.025, '#8fdcff', [0, 0, 0], [Math.PI / 2, 0, 0], 1)]))
  return [{ object: moons, parent: aura }]
}

export const look: WeaponLook = { model: moonGlaive, divineModel: lunarCyclone, worn: glaiveAtTheRight, ascended: moonsAroundTheWaist, effect: createMoonGlaive }
