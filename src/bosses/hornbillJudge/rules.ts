import { aimed, circle, starburst, type Shape } from '../../world/strikeShapes'
import type { Enemy } from '../../world/state'
import type { Boss } from '../boss'

const verdicts = new WeakMap<Enemy, Shape[]>()

export const hornbillJudge: Boss = {
  description: 'Points his beak at you again and again until there is nowhere left to stand.',
  health: 2700, touchDamage: 18, strikeDamage: 26, radius: 1.8, hop: 0.5, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => {
      const beams = [...(note === 0 ? [] : (verdicts.get(boss) ?? [])), aimed('beam', boss.position, player, 32, 3)]
      verdicts.set(boss, beams)
      return beams
    },
    (boss, _, note) => starburst(boss.position, 9, note * 0.35),
  ],
  belowHalf: [
    (_, player) => [circle('leap', player, 3.5)],
  ],
}
