import { headingBetween, type Point } from '../../world/maths'
import { circle, line, nearby, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const tick = 0.42
const handLength = 28

const angleTo = (from: Point, to: Point) => {
  const { x, z } = headingBetween(from, to)
  return Math.atan2(x, z)
}

const hand = (from: Point, angle: number) => line('beam', from, turned(angle), handLength, 2.4)

export const regulator: Boss = {
  description: 'A thin clock with too many arms. Its long beam moves like a second hand, one step for each note.',
  health: 2700, touchDamage: 17, strikeDamage: 25, radius: 2.2, hop: 0.2, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1,
  phrases: [
    (boss, player, note, notes) => [hand(boss.position, angleTo(boss.position, player) + (note - (notes - 1) / 2) * tick)],
    (boss, player, note) => {
      const angle = angleTo(boss.position, player) - note * tick
      return [hand(boss.position, angle), hand(boss.position, angle + Math.PI), hand(boss.position, angle + (Math.PI * 2) / 3)]
    },
    (_, player, note) => [circle('slam', player, 3), circle('slam', nearby(player, 8 + note), 3), circle('slam', nearby(player, 8 + note), 3)],
  ],
}
