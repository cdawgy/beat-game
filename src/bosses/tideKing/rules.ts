import { headingBetween } from '../../world/maths'
import { allBut, arc, bearing, circle, line, move, nearby, starburst } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const firstShore = 22
const lastShore = 8
const lastGround = 8

export const tideKing: Boss = {
  description: 'The sea, crowned and come to collect. Slams that follow you, bursts of spray and one great beam, with shrimp at his heels, and then he calls the sea in over the whole hall and strikes the last dry ground. At half his health his crown falls, and he floods only your half.',
  health: 24000, touchDamage: 24, strikeDamage: 32, radius: 3, hop: 0.5, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1, turns: true,
  phrases: [
    move('followingSlams', (_, player) => [circle('slam', player, 4.2), circle('slam', nearby(player, 9), 3.6), circle('slam', nearby(player, 12), 3.6), circle('slam', nearby(player, 14), 3.6)]),
    move('spray', (boss, _, note) => starburst(boss.position, 12, note * 0.26)),
    move('greatBeam', (boss, player) => [line('beam', boss.position, headingBetween(boss.position, player), 30, 7)]),
    move('springTide', (boss, _, note, notes, { arena, target }) => {
      const { position, radius } = arena
      if (note === notes - 1) return [circle('slam', position, lastGround)]
      const shore = firstShore - ((firstShore - lastShore) * note) / Math.max(1, notes - 2)
      return [boss.isBelowHalf ? arc(position, bearing(position, target), Math.PI / 2, shore, radius) : allBut(position, shore, position, radius)]
    }),
  ],
  guards: { kind: 'swarmling', count: 3 },
}
