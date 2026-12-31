import { headingBetween } from '../../world/maths'
import { circle, line, nearby, starburst, turned } from '../../world/strikeShapes'
import type { Point } from '../../world/maths'
import type { Boss } from '../boss'

const fan = (from: Point, to: Point, count: number, spread: number, sway: number) => {
  const heading = headingBetween(from, to)
  const facing = Math.atan2(heading.x, heading.z) + sway
  return Array.from({ length: count }, (_, ray) => line('beam', from, turned(facing + (ray - (count - 1) / 2) * spread), 30, 1.8))
}

export const worldSerpent: Boss = {
  description: 'The head itself, risen from the ground. Fans of beams, venom underfoot and a starburst from its crown.',
  health: 24000, touchDamage: 24, strikeDamage: 32, radius: 3, hop: 0.45, shoveability: 0, worth: 0, comfortableDistance: 12, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => fan(boss.position, player, note % 2 ? 2 : 5, note % 2 ? 0.84 : 0.42, 0),
    (boss, player) => [circle('slam', player, 3.6), circle('slam', nearby(player, 11), 3.6), ...fan(boss.position, player, 2, 0.7, 0)],
    (boss, _, note) => starburst(boss.position, 10, note * 0.22),
    (boss, player, note) => (note % 2 ? [circle('slam', player, 4.2), ...starburst(boss.position, 6, note * 0.3)] : fan(boss.position, player, 3, 0.45, 0)),
  ],
}
