import { circle, move, wedge } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const maceReach = 13
const quarterTurn = Math.PI / 2

export const goblinKing: Boss = {
  description: 'Leaps onto your head, calls his guard and swings his mace all the way round, one side and then the other. At half his health his crown falls off, and in his rage he stamps on both beats.',
  health: 950, touchDamage: 15, strikeDamage: 22, radius: 1.9, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance: 3, mostAtOnce: 1, turns: true,
  phrases: [
    move('pounce', (_, player) => [circle('leap', player, 4)]),
    move('mace', (boss, _, note, notes, { aim }) => [wedge(boss.position, aim + (note * 2 < notes ? quarterTurn : -quarterTurn), quarterTurn, maceReach)]),
    move('stamp', (boss, player, note, notes) => (note === notes - 1 ? [circle('slam', boss.position, 9)] : boss.isBelowHalf ? [circle('slam', boss.position, 6)] : [circle('leap', player, 4)])),
  ],
  guards: { kind: 'footman', count: 3 },
}
