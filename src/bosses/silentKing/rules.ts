import type { Point } from '../../world/maths'
import { aimed, arc, bearing, circle, line, move, starburst, turned } from '../../world/strikeShapes'
import type { Enemy } from '../../world/state'
import type { Boss } from '../boss'
import { nextDashFrom } from '../footwork'

const day = Math.PI / 6
const ringInside = 9
const ringOutside = 16
const yearsEnd = 9
const longestStride = 24
const stares = new WeakMap<Enemy, { aim: number; side: number }>()
const thrones = new WeakMap<Enemy, Point>()

const throneOf = (boss: Enemy) => {
  const throne = thrones.get(boss) ?? { ...boss.position }
  thrones.set(boss, throne)
  return throne
}

export const silentKing: Boss = {
  description: 'Sweeps his stare across the square, counts the days round his calendar and orders you to be still. At half his health he stands up, and the count stays on the throne.',
  health: 36000, touchDamage: 28, strikeDamage: 40, radius: 3, hop: 0.2, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1, turns: true,
  phrases: [
    move('stare', (boss, player, note, _, { before }) => {
      const known = stares.get(boss)
      const stare = before.length && known ? known : { aim: bearing(boss.position, player), side: known ? -known.side : 1 }
      stares.set(boss, stare)
      return [line('beam', boss.position, turned(stare.aim + stare.side * note * 0.3), 42, 3.4)]
    }),
    move('calendar', (boss, _, note, notes, { aim, roll }) => {
      const centre = boss.isBelowHalf ? throneOf(boss) : boss.position
      if (note === notes - 1) return [circle('slam', centre, yearsEnd)]
      return [arc(centre, aim + (roll < 0.5 ? -1 : 1) * (note + 0.5) * day * 2, day, ringInside, ringOutside)]
    }),
    move('beStill', (boss, player, note, notes) => [circle('slam', player, 4), ...(note === notes - 1 ? [circle('slam', boss.position, 13)] : [])]),
  ],
  belowHalf: [
    move('standsUp', (boss, player, note, notes, start) => {
      const from = nextDashFrom(boss, start)
      if (note === 0 || note === 3) return [aimed('dash', from, player, longestStride, 6)]
      return note === notes - 1 ? [circle('leap', player, 6)] : starburst(from, 10, 0)
    }),
  ],
  step: (boss) => {
    if (boss.isBelowHalf) throneOf(boss)
    return null
  },
}
