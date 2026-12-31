import type { Anatomy } from '../../scene/hero/anatomy'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { WeaponLook } from '../../scene/items/itemLooks'
import { assemble, spinning } from '../../scene/items/model'
import { gold, orbit, ring } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'
import { createStarfall } from './effect'
import { comet, meteorShower, star, starfall } from './model'

const starsOverhead = ({ anatomy, isEvolved, mastery }: Wearing): Piece[] => {
  const count = 3 + Math.round(mastery * 2)
  const stars = Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * Math.PI * 2
    const { body, heart } = star({ size: 0.24, body: isEvolved ? gold : '#ff7fdc', heart: isEvolved ? '#ff8ede' : '#ffd9f5' })
    return positioned(assemble([body], [heart]), [Math.sin(angle) * 0.85, Math.cos(angle) * 0.85, 0], 1, [0, 0, -angle])
  })
  const wheel = spinning(assemble([], [ring(0.85, 0.018, '#ff9fe6', [0, 0, 0], [0, 0, 0], 1)], ...stars), 0.12, 'z')
  return [{ object: positioned(assemble([], [], wheel), [0, 3, -1], 1, [-0.75, 0, 0]), parent: anatomy.aura }]
}

const cometsCircling = ({ aura }: Anatomy): Piece[] => {
  const comets = orbit(4, 1.9, () => [], 0.22, 0)
  comets.children.forEach((perch) => perch.add(comet(0.27, { body: gold, heart: '#fff0fb' }, ['#ff8ede', '#c77dff', '#ffd76a'], Math.PI / 2)))
  return [{ object: positioned(assemble([], [], comets), [0, 1.9, 0], 1, [0.18, 0, 0.32]), parent: aura }]
}

export const look: WeaponLook = { model: starfall, divineModel: meteorShower, worn: starsOverhead, ascended: cometsCircling, effect: createStarfall }
