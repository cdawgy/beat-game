import { headingBetween, type Point } from '../../world/maths'
import { circle, starburst } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const pastThePlayer = (from: Point, player: Point, reach: number): Point => {
  const heading = headingBetween(from, player)
  return { x: player.x + heading.x * reach, z: player.z + heading.z * reach }
}

export const royalFamily: Boss = {
  description: 'Two crowned dancers. They swap places by leaping, and one of them always lands where you were going.',
  health: 6250, touchDamage: 19, strikeDamage: 27, radius: 1.5, hop: 0.8, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 2,
  phrases: [
    (boss, player) => [circle('leap', pastThePlayer(boss.position, player, 6), 3.8)],
    (boss, player, note) => (note % 2 ? [circle('slam', player, 3.4), ...starburst(boss.position, 7, note * 0.4)] : [circle('leap', player, 3.8)]),
    (boss, player, note, notes) => (note === notes - 1 ? [circle('leap', pastThePlayer(boss.position, player, 8), 4.2)] : [circle('slam', boss.position, 6), circle('slam', pastThePlayer(boss.position, player, note * 3 - 3), 3)]),
  ],
}
