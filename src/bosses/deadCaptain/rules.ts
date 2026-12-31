import { headingBetween, type Point } from '../../world/maths'
import { circle, line, nearby, starburst } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const guns = [-4, -3, -2, -1, 0, 1, 2, 3, 4]
const gunSpacing = 2.5
const gapWidth = 1

const broadside = (from: Point, heading: Point, gap: number) =>
  guns
    .filter((gun) => Math.abs(gun - gap) > gapWidth)
    .map((gun) => line('shot', { x: from.x - heading.z * gun * gunSpacing, z: from.z + heading.x * gun * gunSpacing }, heading, 14, 1.1))

export const deadCaptain: Boss = {
  description: 'Half man, half figurehead. Fires broadsides with one gap in each row, then leaps the rail at you.',
  health: 7000, touchDamage: 17, strikeDamage: 25, radius: 2.3, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance: 12, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => broadside(boss.position, headingBetween(boss.position, player), ((note * 3) % 5) - 2),
    (_, player, note, notes) =>
      note === notes - 1 ? [circle('leap', player, 4.5)] : [circle('slam', player, 3.4), circle('slam', nearby(player, 9), 3.4)],
    (boss, player, note) => {
      const heading = headingBetween(boss.position, player)
      const side = note % 2 ? 1 : -1
      const from = { x: player.x - heading.z * 14 * side, z: player.z + heading.x * 14 * side }
      return broadside(from, headingBetween(from, player), ((note * 2) % 5) - 2)
    },
    (boss, _, note) => starburst(boss.position, 11, note * 0.29),
  ],
}
