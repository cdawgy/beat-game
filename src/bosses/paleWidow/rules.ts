import { clamp, distanceBetween, headingBetween } from '../../world/maths'
import { bearing, circle, line, move, nearby, onward, riding, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { toward } from '../footwork'

const guns = [-4, -3, -2, -1, 0, 1, 2, 3, 4]
const gunSpacing = 2.6
const gapWidth = 1
const hullWidth = 7
const shortestHaul = 9
const longestHaul = 24
const pastTheWidow = 4
const sailingCircle = 15
const sailingLead = 0.5

export const paleWidow: Boss = {
  description: 'A ghost ship that fires whole rows of shot. Every row has a gap, and the gap moves. Her widow steps off the bow, lands where you stand and hauls the ship in after her. At half her health the masts come down, and the hulk sails round and round the harbour.',
  health: 2400, touchDamage: 18, strikeDamage: 24, radius: 2.6, hop: 0.7, shoveability: 0, worth: 0, comfortableDistance: 13, mostAtOnce: 1, flies: true, turns: true,
  phrases: [
    move('broadside', (boss, player, note) => {
      const heading = headingBetween(boss.position, player)
      const gap = ((note * 3) % 7) - 3
      return guns.filter((gun) => Math.abs(gun - gap) > gapWidth).map((gun) => line('beam', { x: boss.position.x - heading.z * gun * gunSpacing, z: boss.position.z + heading.x * gun * gunSpacing }, heading, 36, 1.5))
    }),
    move('haul', (boss, _, note, notes, { aim, target }) => {
      const length = clamp(distanceBetween(boss.position, target), shortestHaul, longestHaul)
      const widow = onward(boss.position, aim, length)
      if (note === notes - 1) return [riding(line('beam', boss.position, turned(aim), length + pastTheWidow, hullWidth), widow)]
      return note ? [line('beam', boss.position, turned(aim), length, 2.6), circle('slam', widow, 4.5)] : [circle('slam', widow, 4.5)]
    }),
    move('mortar', (_, player) => [circle('slam', player, 3.6), circle('slam', nearby(player, 10), 3.6), circle('slam', nearby(player, 10), 3.6)]),
  ],
  step: ({ isBelowHalf, position }, _, stride, { arena }) => (isBelowHalf ? toward(position, onward(arena.position, bearing(arena.position, position) + sailingLead, sailingCircle), stride * 1.1) : null),
}
