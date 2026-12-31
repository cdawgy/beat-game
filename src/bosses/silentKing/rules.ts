import { aimed, bearing, circle, line, onward, starburst, turned } from '../../world/strikeShapes'
import type { Enemy } from '../../world/state'
import type { Boss } from '../boss'

const stares = new WeakMap<Enemy, { aim: number; side: number }>()

export const silentKing: Boss = {
  description: 'Sweeps his stare across the square, counts down on his calendar and orders you to be still.',
  health: 36000, touchDamage: 24, strikeDamage: 32, radius: 3, hop: 0.2, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => {
      const before = stares.get(boss)
      const stare = note === 0 || !before ? { aim: bearing(boss.position, player), side: before ? -before.side : 1 } : before
      stares.set(boss, stare)
      return [line('beam', boss.position, turned(stare.aim + stare.side * note * 0.3), 42, 3.4)]
    },
    (boss, _, note) => Array.from({ length: 8 }, (_, day) => circle('slam', onward(boss.position, (day / 8) * Math.PI * 2, note % 2 ? 15 : 8), 4)),
    (boss, player, note, notes) => [circle('slam', player, 4), ...(note === notes - 1 ? [circle('slam', boss.position, 13)] : [])],
  ],
  belowHalf: [
    (boss, player, note) => (note === 0 || note === 3 ? [aimed('dash', boss.position, player, 24, 6)] : note === 5 ? [circle('leap', player, 6)] : starburst(boss.position, 10, 0)),
  ],
}
