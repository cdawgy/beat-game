import { bothSides, part } from '../../scene/creatures/parts'
import type { Anatomy } from '../../scene/hero/anatomy'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { WeaponLook } from '../../scene/items/itemLooks'
import { assemble, floating, spinning } from '../../scene/items/model'
import { gem, gold, ring } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'
import { createFrostOrb } from './effect'
import { absoluteZero, frostOrb, iceBall, snowflake } from './model'

const orbAroundTheHero = ({ anatomy, isEvolved, mastery }: Wearing): Piece[] => {
  const orbs = isEvolved ? [-1, 1] : [1]
  const carried = orbs.map((side) => {
    const flake = assemble([], snowflake({ radius: 0.52, thickness: 0.07, colour: '#6fc3ff', tip: isEvolved ? '#ffd257' : '#dff5ff' }))
    const orb = assemble([], [], iceBall(0.26 + mastery * 0.05, '#3f8cff'), spinning(positioned(flake, [0, 0, 0], 1, [-0.8, 0, 0]), 0.2))
    return floating(positioned(orb, [0, 1.05, side * 1.65]), 0.12, side)
  })
  return [{ object: spinning(assemble([], [], ...carried), 0.16), parent: anatomy.aura }]
}

const gownOfIce = ({ body }: Anatomy): Piece[] => {
  const shards = Array.from({ length: 12 }, (_, index) => {
    const angle = ((index + 0.5) / 12) * Math.PI * 2
    const isLong = index % 2 === 0
    return part(gem(0.2), isLong ? '#4f9cff' : '#c9e2ff', { at: [Math.sin(angle) * (isLong ? 0.92 : 0.78), isLong ? 0.62 : 0.72, Math.cos(angle) * (isLong ? 0.92 : 0.78)], stretch: [0.75, isLong ? 2.7 : 1.8, 0.5], turn: [-0.85, angle, 0] })
  })
  const gauntlets = bothSides((side) => [0, 1, 2].map((spike) => part(gem(0.11), spike === 1 ? '#c9e2ff' : '#4f9cff', { at: [side * (0.66 + spike * 0.02), 0.95 + spike * 0.14, 0.12 - spike * 0.05], turn: [0, 0, -side * 1], stretch: [0.7, 1.9, 0.7] })))
  const brooch = assemble([], snowflake({ radius: 0.34, thickness: 0.06, colour: '#9fd8ff', tip: gold }))
  return [
    { object: assemble([...shards, ...gauntlets], [ring(0.56, 0.05, '#9fd8ff', [0, 0.92, 0], [Math.PI / 2, 0, 0], 1)]), parent: body },
    { object: positioned(brooch, [0, 1.38, 0.5], 1, [-0.12, 0, 0]), parent: body },
  ]
}

export const look: WeaponLook = { model: frostOrb, divineModel: absoluteZero, worn: orbAroundTheHero, ascended: gownOfIce, effect: createFrostOrb }
