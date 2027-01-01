import { aimed, circle, move, onward, starburst, wedge } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const faceTurn = 0.63
const gazeSpread = 0.26
const gazeReach = 16

export const thousandMask: Boss = {
  description: 'Turns a new face to you for each phrase, bursting underfoot and closing a fan of beams. Then it looks both ways at once, laughing in front and weeping behind, and turns like a lighthouse. At half its health the laughing face falls off, and it turns the other way.',
  health: 7000, touchDamage: 16, strikeDamage: 24, radius: 2.2, hop: 0.45, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1, flies: true, turns: true,
  phrases: [
    move('laughing', (_, player, note) => [circle('slam', player, 2.6), ...[0, 3.14].map((opposite) => circle('slam', onward(player, note * 1.2 + opposite, 7), 2.6))]),
    move('bothFaces', (boss, _, note, __, { aim }) => [0, Math.PI].map((opposite) => wedge(boss.position, aim + opposite + note * (boss.isBelowHalf ? -faceTurn : faceTurn), gazeSpread, gazeReach))),
    move('weeping', (boss, player, note) => [aimed('beam', boss.position, player, 28, 2, -0.5 + 0.25 * note)]),
  ],
  belowHalf: [
    move('blank', (boss, _, note, notes) => [...(note % 2 ? [] : starburst(boss.position, 12, note * 0.26)), ...(note === notes - 1 ? [circle('slam', boss.position, 9)] : [])]),
  ],
}
