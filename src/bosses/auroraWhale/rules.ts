import { aimed, circle, onward } from '../../world/strikeShapes'
import { within } from '../aim'
import type { Boss } from '../boss'

const voices = [5, 9, 10, 10, 10]

export const auroraWhale: Boss = {
  description: 'Sings rings that open wider and wider, sweeps its tail across you and leaps from the light.',
  health: 20000, touchDamage: 18, strikeDamage: 26, radius: 3, hop: 0.25, shoveability: 0, worth: 0, comfortableDistance: 10, mostAtOnce: 1, flies: true,
  phrases: [
    (boss, _, note) => Array.from({ length: voices[note] }, (_, voice) => circle('slam', onward(boss.position, (voice / voices[note]) * Math.PI * 2, 6 + note * 4), 2)),
    (boss, player, note) => [aimed('beam', boss.position, player, 36, 3, 0.9 - note * 0.45)],
  ],
  belowHalf: [
    (_, player, note, notes) => (note === notes - 1 ? [circle('leap', player, 7)] : Array.from({ length: 3 }, () => circle('slam', within(player, 10), 2.6))),
  ],
}
