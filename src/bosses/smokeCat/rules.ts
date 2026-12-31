import { aimed, circle, onward } from '../../world/strikeShapes'
import type { Enemy } from '../../world/state'
import type { Point } from '../../world/maths'
import type { Boss } from '../boss'

const widestRing = 10
const lastRing = 5
const rings = new WeakMap<Enemy, Point>()

export const smokeCat: Boss = {
  description: 'Leaps a star around you, closes rings of smoke and lashes its tail.',
  health: 12500, touchDamage: 18, strikeDamage: 26, radius: 2, hop: 0.75, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1,
  phrases: [
    (_, player, note) => [circle('leap', onward(player, note * 2.51, 9), 4)],
    (boss, player, note, notes) => {
      const centre = (note ? rings.get(boss) : undefined) ?? { ...player }
      rings.set(boss, centre)
      return Array.from({ length: 8 }, (_, puff) => circle('slam', onward(centre, (puff * Math.PI) / 4, widestRing - ((widestRing - lastRing) * note) / Math.max(1, notes - 1)), 3))
    },
  ],
  belowHalf: [
    (boss, player, note) => [aimed('beam', boss.position, player, 26, 3, 1.2 - 0.6 * note)],
  ],
}
