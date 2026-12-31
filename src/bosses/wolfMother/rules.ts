import { aimed, bearing, circle, onward, type Phrase } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const howl: Phrase = (boss, _, note) => (note === 0 ? [circle('slam', boss.position, 12)] : [])

export const wolfMother: Boss = {
  description: 'Circles you in great leaps, waits, snaps and howls for her pack.',
  health: 7000, touchDamage: 16, strikeDamage: 24, radius: 2.2, hop: 0.7, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1,
  phrases: [
    (_, player, note) => [circle('leap', onward(player, note * 1.26, 10), 4)],
    (boss, player, note, notes) => (note < 2 || note === notes - 1 ? [aimed('dash', boss.position, player, 28, 3)] : []),
  ],
  belowHalf: [howl],
  guards: { kind: 'footman', count: 3 },
  summons: [{ phrase: howl, kind: 'swarmling', at: (boss, player) => onward(boss, bearing(player, boss), 5) }],
}
