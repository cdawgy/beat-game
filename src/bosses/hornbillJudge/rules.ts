import { aimed, circle, move, starburst } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const beamLength = 32
const beamWidth = 3
const dockRadius = 5

export const hornbillJudge: Boss = {
  description: 'Points his beak at you again and again, and every beam he has passed burns with the new one until his gavel comes down on the dock. At half his health his wig falls off, and he hops down to peck.',
  health: 2700, touchDamage: 18, strikeDamage: 26, radius: 1.8, hop: 0.5, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1, turns: true,
  phrases: [
    move('verdict', (boss, player, note, notes, { target, before }) => [
      ...before,
      aimed('beam', boss.position, player, beamLength, beamWidth),
      ...(note === notes - 1 ? [circle('slam', target, dockRadius)] : []),
    ]),
    move('feathers', (boss, _, note) => starburst(boss.position, 9, note * 0.35)),
  ],
  belowHalf: [
    move('peck', (_, player) => [circle('leap', player, 3.5)]),
  ],
}
