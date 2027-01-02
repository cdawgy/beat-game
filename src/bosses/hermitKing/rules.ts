import { distanceBetween, headingBetween } from '../../world/maths'
import { bearing, circle, line, move, onward, turned, type Shape } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { nextDashFrom, toward } from '../footwork'

const sidelong = 0.45
const clawReach = 4.6
const furrowLength = 12
const furrowWidth = 3
const stillWithin = 1
const usualDistance = 5
const circlingPace = 0.5
const walkingShare = 0.45
const mostHurry = 2

const endOf = ({ shape, centre, heading, length }: Shape) => (shape === 'line' ? { x: centre.x + heading.x * length, z: centre.z + heading.z * length } : centre)

export const hermitKing: Boss = {
  description: 'A crab who wears a whole tower. Brings his claws down on the beat, drags one through the sand after you and charges at you sideways. At half his health the top of the tower falls, and he sidles round you.',
  health: 1300, touchDamage: 10, strikeDamage: 22, radius: 2.4, hop: walkingShare, shoveability: 0, worth: 0, comfortableDistance: usualDistance, mostAtOnce: 1, turns: true,
  phrases: [
    move('clawSlam', (_, player) => [circle('slam', player, 4)]),
    move('doubleClaw', (boss, player, note) => {
      const heading = headingBetween(boss.position, player)
      const side = note % 2 ? 1 : -1
      return [circle('slam', { x: player.x - heading.z * clawReach * side, z: player.z + heading.x * clawReach * side }, 3.6), circle('slam', player, 3)]
    }),
    move('sidle', (boss, player, note, _, start) => {
      const from = nextDashFrom(boss, start)
      return [line('dash', from, turned(bearing(from, player) + (note % 2 ? sidelong : -sidelong)), 20, 4.5)]
    }),
    move('rake', (boss, player, __, ___, { before, target }) => {
      if (!before[0]) return [circle('slam', target, 4)]
      const from = endOf(before[0])
      const way = distanceBetween(from, player) > stillWithin ? bearing(from, player) : bearing(boss.position, from)
      return [line('beam', from, turned(way), furrowLength, furrowWidth)]
    }),
  ],
  step: ({ isBelowHalf, position }, player, stride) => {
    if (!isBelowHalf) return null
    const length = stride * walkingShare * circlingPace
    const around = onward(player, bearing(player, position) + length / usualDistance, Math.max(usualDistance, distanceBetween(player, position) - length))
    return toward(position, around, length * mostHurry)
  },
}
