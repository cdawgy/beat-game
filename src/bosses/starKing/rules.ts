import { headingBetween } from '../../world/maths'
import { circle, line, nearby, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const crownPoints = 6

const around = (count: number, turn: number) => Array.from({ length: count }, (_, index) => turned((index / count) * Math.PI * 2 + turn))

export const starKing: Boss = {
  description: 'A small man under an enormous burning crown. Beams from every point of it, slams on the kick and stars of his own.',
  health: 24000, touchDamage: 24, strikeDamage: 32, radius: 1.8, hop: 0.45, shoveability: 0, worth: 0, comfortableDistance: 10, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => (note % 2 ? [circle('slam', player, 3.8)] : around(crownPoints, note * 0.26).map((heading) => line('beam', boss.position, heading, 28, 1.7))),
    (_, player, note) => [circle('slam', player, 3.6), ...around(4, note * 0.6).map((heading) => circle('slam', { x: player.x + heading.x * 9, z: player.z + heading.z * 9 }, 3.6))],
    (boss, player, note) => {
      const aim = headingBetween(boss.position, player)
      const facing = Math.atan2(aim.x, aim.z)
      return [...[-0.7, 0, 0.7].map((spread) => line('beam', boss.position, turned(facing + spread + (note % 2 ? 0.35 : 0)), 28, 2)), circle('slam', nearby(player, 9), 4)]
    },
    (boss, player, note, notes) => (note === notes - 1
      ? around(crownPoints * 2, 0).map((heading) => line('beam', boss.position, heading, 28, 1.2))
      : [circle('slam', player, 4), circle('slam', nearby(player, 9), 3.6), circle('slam', boss.position, 6)]),
  ],
}
