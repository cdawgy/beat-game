import { Group } from 'three'
import { cone, part } from '../../scene/creatures/parts'
import type { Anatomy } from '../../scene/hero/anatomy'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { WeaponLook } from '../../scene/items/itemLooks'
import { assemble, floating } from '../../scene/items/model'
import { gold } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'
import { createRavenFlock } from './effect'
import { allfatherPlumage, allfathersWings, flyingRaven, nightPlumage, ravenFlock, ravenWings } from './model'

const ravensAboveTheShoulders = ({ anatomy, isEvolved, mastery }: Wearing): Piece[] =>
  [-1, 1].map((side) => {
    const bird = flyingRaven(isEvolved ? allfatherPlumage : nightPlumage, 0.2)
    const perch = positioned(new Group(), [side * 1.02, 2.72, -0.5])
    perch.add(positioned(bird, [0, 0, 0], isEvolved ? 0.52 : 0.38 + mastery * 0.08, [0.1, side * 0.3, side * 0.12]))
    return { object: floating(perch, 0.14, side), parent: anatomy.body }
  })

const wingWidth = 1.15
const wingHeight = 1.75

const allfathersMantle = ({ body }: Anatomy): Piece[] => {
  const pair = positioned(assemble(ravenWings(allfatherPlumage, -0.3).map((feather) => feather.scale(wingWidth, wingHeight, wingWidth))), [0, 1.3, -0.6])
  pair.userData.isWings = true
  const collar = assemble(
    Array.from({ length: 11 }, (_, index) => {
      const angle = Math.PI * 0.28 + (index / 10) * Math.PI * 1.44
      return part(cone(0.13, 0.52, 4), index % 2 ? '#6656c4' : gold, { at: [Math.sin(angle) * 0.6, 1.72, Math.cos(angle) * 0.5 - 0.06], turn: [0.9, angle, 0], stretch: [1, 1, 1] })
    }),
  )
  return [{ object: pair, parent: body }, { object: collar, parent: body }]
}

export const look: WeaponLook = { model: ravenFlock, divineModel: allfathersWings, worn: ravensAboveTheShoulders, ascended: allfathersMantle, effect: createRavenFlock }
