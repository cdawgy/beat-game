import { bearing, circle, line, move, turned } from '../../world/strikeShapes'
import { distanceBetween, type Point } from '../../world/maths'
import type { Boss } from '../boss'

const tick = 0.42
const handLength = 28
const runeSpacing = 9
const columns = 4
const markRadius = 3.6
const beatRadius = 4.2
const idleTick = 3.5
const patterns = [[0, 2], [1, 3], [0, 3], [1, 2]]

const hand = (from: Point, angle: number) => line('beam', from, turned(angle), handLength, 2.4)

const runeAt = (middle: Point, column: number, row: number): Point => ({ x: middle.x + (column - (columns - 1) / 2) * runeSpacing, z: middle.z + (row - (columns - 1) / 2) * runeSpacing })

export const regulator: Boss = {
  description: 'A thin clock with too many arms. Its long beam moves like a second hand, one step for each note, and it writes a bar of its own on the runes, column by column. At half its health the pendulum drops off and it loses time.',
  health: 2700, touchDamage: 17, strikeDamage: 32, radius: 2.2, hop: 0.2, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1, turns: true,
  phrases: [
    move('secondHand', (boss, player, note, notes) => {
      if (boss.isBelowHalf && note % 2) return [circle('slam', boss.position, idleTick)]
      return [hand(boss.position, bearing(boss.position, player) + (note - (notes - 1) / 2) * tick)]
    }),
    move('threeHands', (boss, player, note) => {
      const angle = bearing(boss.position, player) - note * tick
      return [hand(boss.position, angle), hand(boss.position, angle + Math.PI), hand(boss.position, angle + (Math.PI * 2) / 3)]
    }),
    move('writesABar', (_, player, note, notes, { roll, arena }) => {
      const column = Math.round(((columns - 1) * note) / Math.max(1, notes - 1))
      const written = patterns[(Math.floor(roll * patterns.length) + note) % patterns.length].map((row) => runeAt(arena.position, column, row))
      const isClear = written.every((rune) => distanceBetween(rune, player) > markRadius + beatRadius)
      return [...written.map((rune) => circle('slam', rune, markRadius)), ...(isClear ? [circle('slam', player, beatRadius)] : [])]
    }),
  ],
}
