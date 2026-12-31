import { aimed, bearing, circle, line, starburst, turned } from '../../world/strikeShapes'
import { through, within } from '../aim'
import type { Boss } from '../boss'

export const oldNorthWind: Boss = {
  description: 'Breathes a gale through you, throws hail, reaches out with fingers of ice and at last looks up.',
  health: 24000, touchDamage: 24, strikeDamage: 32, radius: 2.8, hop: 0.3, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1, flies: true,
  phrases: [
    (boss, player, note) => [note === 0 || note === 3 ? through('beam', player, bearing(boss.position, player), 42, 5) : circle('slam', player, 3.5)],
    (_, player, note) => (note % 2 ? Array.from({ length: 7 }, () => circle('slam', within(player, 13), 2.4)) : [circle('slam', player, 4)]),
    (boss, _, note) => Array.from({ length: 4 }, (_, finger) => line('beam', boss.position, turned(finger * 1.571 + note * 0.2), 40, 2)),
  ],
  belowHalf: [
    (boss, player, note) => (note % 2 ? starburst(boss.position, 11, note * 0.29) : [aimed('dash', boss.position, player, 30, 5)]),
  ],
}
