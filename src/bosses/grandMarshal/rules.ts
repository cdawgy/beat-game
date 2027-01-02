import { distanceBetween } from '../../world/maths'
import { allBut, bearing, circle, move, onward, riding, starburst } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { wellInside } from '../footwork'

const stride = 3.5
const crowdHollow = 6.5
const crowdReach = 15
const nearMiddle = 6
const roomAtWall = 4
const passingBy = 5

export const grandMarshal: Boss = {
  description: 'Strolls with the crowd pressing in round him, so stay in step beside him, and spins his parasol. At half his health the parasol is torn away and he strolls at you.',
  health: 900, touchDamage: 15, strikeDamage: 22, radius: 1.8, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1, turns: true,
  phrases: [
    move('secondLine', (boss, _, __, ___, { aim, target, arena, before }) => {
      const from = before[0]?.ride?.[0] ?? boss.position
      const way = boss.isBelowHalf
        ? bearing(boss.position, onward(target, aim + Math.PI / 2, passingBy))
        : distanceBetween(boss.position, arena.position) < nearMiddle ? aim : bearing(boss.position, arena.position)
      const next = wellInside(onward(from, way, stride), arena, roomAtWall)
      return [riding(allBut(next, crowdHollow, next, crowdReach), next)]
    }),
    move('parasol', (boss, _, note, notes) => (note === notes - 1 ? [circle('slam', boss.position, 8)] : starburst(boss.position, boss.isBelowHalf ? 5 : 7, note * 0.45))),
  ],
}
