import { aimed, circle, line, move, onward, starburst, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const billet = 3.5
const drawnEachBlow = 8
const wholeBlade = 24
const bladeWidth = 3
const quenchedWidth = 4

export const coldSmith: Boss = {
  description: 'Brings his hammer down, throws sparks all round and draws a blade across the floor, longer with every blow, then quenches it. At half his health the hammer head flies off and he fills his bellows for one great blast.',
  health: 2700, touchDamage: 21, strikeDamage: 31, radius: 2.4, hop: 0.35, shoveability: 0, worth: 0, comfortableDistance: 5, mostAtOnce: 1, turns: true,
  phrases: [
    move('anvil', (boss, player, note, notes) => [circle('slam', player, 4), ...(note === notes - 1 ? [circle('slam', boss.position, 10)] : [])]),
    move('sparks', (boss, _, note) => starburst(boss.position, 8, note * 0.39)),
    move('forging', (_, __, note, notes, { aim, target }) => {
      if (note === notes - 1) return [line('beam', target, turned(aim), wholeBlade, quenchedWidth), circle('slam', onward(target, aim, wholeBlade), billet)]
      return [note ? line('beam', target, turned(aim), Math.min(wholeBlade, note * drawnEachBlow), bladeWidth) : circle('slam', target, billet)]
    }),
  ],
  belowHalf: [
    move('bellows', (boss, player, note, notes) => [note === notes - 1 ? aimed('beam', boss.position, player, 32, 8) : circle('slam', boss.position, 3)]),
  ],
}
