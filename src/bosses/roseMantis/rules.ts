import { headingBetween } from '../../world/maths'
import { circle, line, turned } from '../../world/strikeShapes'
import type { Point } from '../../world/maths'
import type { Boss } from '../boss'

const cross = (from: Point, start: number) => [0, 1, 2, 3].map((arm) => line('beam', from, turned(start + (arm * Math.PI) / 2), 28, 1.9))

export const roseMantis: Boss = {
  description: 'Scythe arms and petal wings. It cuts the court into quarters, then leaps on whoever is left.',
  health: 7000, touchDamage: 17, strikeDamage: 25, radius: 2.1, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance: 6, mostAtOnce: 1,
  phrases: [
    (boss, _, note) => cross(boss.position, note * (Math.PI / 4)),
    (_, player) => [circle('leap', player, 4)],
    (boss, player, note) => {
      const heading = headingBetween(boss.position, player)
      const facing = Math.atan2(heading.x, heading.z)
      const spread = note % 2 ? 0.2 : 0.55
      return [-spread, spread].map((twist) => line('beam', boss.position, turned(facing + twist), 28, 2))
    },
    (boss, player, note, notes) => (note === notes - 1 ? [circle('leap', player, 4.5)] : [...cross(boss.position, note * 0.5), circle('slam', player, 3)]),
  ],
}
