import { bearing, circle, line, onward, starburst, turned } from '../../world/strikeShapes'
import type { Enemy } from '../../world/state'
import type { Point } from '../../world/maths'
import type { Boss } from '../boss'

const heard = new WeakMap<Enemy, Point>()
const swoops = new WeakMap<Enemy, { from: Point; to: Point }>()

export const deepBat: Boss = {
  description: 'Sends out calls, strikes where it heard you and where you are now, and swoops.',
  health: 7000, touchDamage: 16, strikeDamage: 24, radius: 2, hop: 0.7, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1, flies: true,
  phrases: [
    (boss, _, note) => starburst(boss.position, 10, note * 0.31),
    (boss, player, note) => {
      const last = note ? heard.get(boss) : undefined
      heard.set(boss, { ...player })
      return [...(last ? [circle('slam', last, 4)] : []), circle('slam', player, 4)]
    },
  ],
  belowHalf: [
    (boss, player, note) => {
      const swoop = swoops.get(boss)
      if (note % 2 && swoop) return [circle('slam', swoop.from, 3), circle('slam', swoop.to, 3)]
      const angle = bearing(boss.position, player)
      swoops.set(boss, { from: { ...boss.position }, to: onward(boss.position, angle, 34) })
      return [line('dash', boss.position, turned(angle), 34, 4)]
    },
  ],
}
