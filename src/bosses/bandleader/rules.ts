import { aimed, bearing, circle, line, onward, starburst, turned } from '../../world/strikeShapes'
import type { Enemy } from '../../world/state'
import type { Point } from '../../world/maths'
import type { Boss } from '../boss'

const places = [-15, -9, -3, 3, 9, 15]
const downbeats = new WeakMap<Enemy, number>()
const waves = new WeakMap<Enemy, { from: Point; toBoss: number; gap: number }>()

export const bandleader: Boss = {
  description: 'Fills a fan of beams on the downbeat, calls in waves of trumpets, breaks on the drums and duels you.',
  health: 24000, touchDamage: 24, strikeDamage: 32, radius: 2.2, hop: 0.45, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => {
      const aim = (note ? downbeats.get(boss) : undefined) ?? bearing(boss.position, player)
      downbeats.set(boss, aim)
      const aside = Math.ceil(note / 2) * (note % 2 ? 0.4 : -0.4)
      return [line('beam', boss.position, turned(aim + aside), 40, 2.6)]
    },
    (boss, player, note) => {
      const wave = (note ? waves.get(boss) : undefined) ?? { from: { ...player }, toBoss: bearing(player, boss.position), gap: Math.floor(Math.random() * places.length) }
      waves.set(boss, wave)
      const front = onward(wave.from, wave.toBoss, 16 - note * 3)
      return places.filter((_, place) => place !== wave.gap).map((aside) => circle('slam', onward(front, wave.toBoss + Math.PI / 2, aside), 3))
    },
    (boss, player, note, notes) => [circle('slam', player, 4), ...(note === notes - 1 ? starburst(boss.position, 8, 0) : [])],
  ],
  belowHalf: [
    (boss, player, note) => [note % 2 ? aimed('beam', boss.position, player, 40, 3) : circle('leap', player, 5)],
  ],
}
