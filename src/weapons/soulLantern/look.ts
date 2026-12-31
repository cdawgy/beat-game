import { Group } from 'three'
import { ball, bothSides, part, tube } from '../../scene/creatures/parts'
import type { Anatomy } from '../../scene/hero/anatomy'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { WeaponLook } from '../../scene/items/itemLooks'
import { assemble, floating } from '../../scene/items/model'
import { gem, gold, ring, whiteGold } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'
import { createSoulLantern } from './effect'
import { lantern, reapersLight, scytheBlade, soulFlame, soulLantern } from './model'

const lanternInFront = ({ anatomy, isEvolved, mastery }: Wearing): Piece[] => {
  const holder = positioned(new Group(), [1.3, 0.95, 0.85])
  const cage = isEvolved ? assemble([], [ring(0.8, 0.04, gold, [0, -0.1, 0], [Math.PI / 2, 0, 0])], lantern({ iron: whiteGold, trim: gold })) : lantern({ iron: '#6a6fa0', trim: gold })
  holder.add(positioned(cage, [0, 0, 0], (isEvolved ? 0.46 : 0.42) + mastery * 0.05, [-0.25, 0, 0]))
  return [{ object: floating(holder, 0.12, 3), parent: anatomy.body }]
}

const scytheOfTheReaper = ({ body }: Anatomy): Piece[] => {
  const { metal, light } = scytheBlade(1.25, whiteGold, '#7dffd6')
  const scythe = assemble(
    [metal.translate(-1.18, 1.4, 0), part(tube(0.055, 0.07, 3.3, 6), gold, { at: [0, 0.2, 0] }), part(tube(0.11, 0.11, 0.36), whiteGold, { at: [0, 1.66, 0] }), part(ball(0.13), whiteGold, { at: [0, -1.5, 0] })],
    [light.translate(-1.18, 1.4, 0), part(gem(0.14), '#7dffd6', { at: [0, 1.66, 0.12], glow: 1.3 })],
  )
  const flames = assemble([], bothSides((side) => soulFlame(0.4).map((flame) => flame.translate(side * 0.6, 1.86, -0.02))))
  return [{ object: positioned(scythe, [0.82, 1.5, -0.95], 0.82, [-0.12, 0, -0.1]), parent: body }, { object: flames, parent: body }]
}

export const look: WeaponLook = { model: soulLantern, divineModel: reapersLight, worn: lanternInFront, ascended: scytheOfTheReaper, effect: createSoulLantern }
