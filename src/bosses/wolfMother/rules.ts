import { aimed, arc, bearing, circle, move, onward, wedge } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { nextDashFrom } from '../footwork'

const howl = move('howl', (boss, _, note) => (note === 0 ? [circle('slam', boss.position, 12)] : []))

export const wolfMother: Boss = {
  description: 'Circles you in great leaps, waits, snaps at your heels until the only way is toward her, and bites. At half her health she goes on three legs, stops leaping and howls for her pack.',
  health: 8900, touchDamage: 6, strikeDamage: 11, radius: 2.2, hop: 0.7, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1, turns: true,
  phrases: [
    move('circleThePrey', (boss, player, note) => [circle(boss.isBelowHalf ? 'slam' : 'leap', onward(player, note * 1.26, 10), 4)]),
    move('bite', (boss, player, note, notes, start) => (note < 2 || note === notes - 1 ? [aimed('dash', nextDashFrom(boss, start), player, 28, 3)] : [])),
    move('heels', (boss, player, note, notes) => {
      const behind = bearing(boss.position, player)
      return [note === notes - 1 ? wedge(boss.position, behind, 0.4, 9) : arc(player, behind, 1.3, 1.5, 6.5)]
    }),
  ],
  belowHalf: [howl],
  guards: { kind: 'footman', count: 3 },
  summons: [{ phrase: howl, kind: 'swarmling', at: (boss, player) => onward(boss, bearing(player, boss), 5) }],
}
