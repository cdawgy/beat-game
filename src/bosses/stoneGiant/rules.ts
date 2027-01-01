import { headingBetween } from '../../world/maths'
import { circle, line, move, nearby, onward, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const rowDepth = 8
const rowLength = 44
const firstRow = 0.5

export const stoneGiant: Boss = {
  description: 'Brings rock down around you, sweeps a wide line and pounds the summit until the snow comes down in rows, from one side of the arena to the other. At half his health his left arm breaks off, and the avalanche comes from the far side instead.',
  health: 2400, touchDamage: 18, strikeDamage: 26, radius: 2.4, hop: 0.4, shoveability: 0, worth: 0, comfortableDistance: 4, mostAtOnce: 1, turns: true,
  phrases: [
    move('rockfall', (_, player) => [circle('slam', player, 4.2), circle('slam', nearby(player, 9), 3.6), circle('slam', nearby(player, 9), 3.6)]),
    move('avalanche', (boss, _, note, notes, { aim }) => {
      const row = boss.isBelowHalf ? notes - 1 - note : note
      return [line('beam', onward(onward(boss.position, aim, firstRow + (row + 0.5) * rowDepth), aim - Math.PI / 2, rowLength / 2), turned(aim + Math.PI / 2), rowLength, rowDepth)]
    }),
    move('sweep', (boss, player, note, notes) => (note === notes - 1 ? [circle('slam', boss.position, 13)] : [line('beam', boss.position, headingBetween(boss.position, player), 26, 5.5)])),
  ],
}
