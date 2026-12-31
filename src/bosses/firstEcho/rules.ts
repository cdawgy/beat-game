import { distanceBetween, headingBetween, type Point } from '../../world/maths'
import { circle, line, nearby, turned } from '../../world/strikeShapes'
import type { Enemy } from '../../world/state'
import type { Boss } from '../boss'

const lastSeen = new WeakMap<Enemy, Point>()

const remember = (boss: Enemy, player: Point) => {
  const before = lastSeen.get(boss) ?? player
  lastSeen.set(boss, { ...player })
  return before
}

const dashTo = (boss: Enemy, point: Point) => line('dash', boss.position, headingBetween(boss.position, point), Math.min(26, distanceBetween(boss.position, point) + 3), 2.8)

const fan = (boss: Enemy, player: Point, blades: number, spread: number, turn = 0) => {
  const aim = Math.atan2(player.x - boss.position.x, player.z - boss.position.z) + turn
  return Array.from({ length: blades }, (_, blade) => line('beam', boss.position, turned(aim + (blade - (blades - 1) / 2) * spread), 28, 1.5))
}

export const firstEcho: Boss = {
  description: 'You, without a face, holding every weapon. It rushes to where you were, fans its blades, then brings the floor down.',
  health: 18000, touchDamage: 24, strikeDamage: 32, radius: 2.2, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => {
      const before = remember(boss, player)
      return note % 2 === 0 ? [dashTo(boss, before)] : fan(boss, player, 3, 0.5)
    },
    (boss, player, note) => {
      remember(boss, player)
      return fan(boss, player, 7, 0.34, note % 2 === 0 ? 0 : 0.17)
    },
    (boss, player, note) => {
      const before = remember(boss, player)
      return [circle('slam', player, 3.6), circle('slam', before, 3.6), circle('slam', nearby(player, 9), 3.6), circle('slam', nearby(player, 13), 3.6), ...(note === 0 ? fan(boss, player, 2, 0.8) : [])]
    },
    (boss, player, note) => {
      const before = remember(boss, player)
      if (note % 3 === 0) return [dashTo(boss, before), circle('slam', player, 3.4)]
      if (note % 3 === 1) return fan(boss, player, 9, 0.3, note * 0.1)
      return Array.from({ length: 8 }, (_, spot) => {
        const out = turned((spot / 8) * Math.PI * 2 + note * 0.4)
        return circle('slam', { x: player.x + out.x * 8, z: player.z + out.z * 8 }, 3)
      })
    },
  ],
}
