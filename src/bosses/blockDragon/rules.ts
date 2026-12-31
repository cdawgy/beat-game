import { headingBetween, type Point } from '../../world/maths'
import { circle, line } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const cell = 7
const slamRadius = 3.2
const offsets = [-1, 0, 1]
const neighbours = [1, 3, 5, 7]

const grid = (player: Point) =>
  offsets.flatMap((row) => offsets.map((column) => ({ x: (Math.round(player.x / cell) + column) * cell, z: (Math.round(player.z / cell) + row) * cell })))

const freeCell = ({ x, z }: Point) => neighbours[Math.abs(Math.round(x * 3 + z * 7)) % neighbours.length]

export const blockDragon: Boss = {
  description: 'A dragon built of cubes. It slams the floor square by square, and always leaves one square free.',
  health: 7000, touchDamage: 17, strikeDamage: 25, radius: 2.8, hop: 0.45, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1,
  phrases: [
    (boss, player, note, notes) => grid(player).filter((_, index) => index !== freeCell(boss.position) && index % notes === note).map((square) => circle('slam', square, slamRadius)),
    (boss, player, note) => {
      const heading = headingBetween(boss.position, player)
      return [1, 2, 3].map((step) => circle('slam', { x: boss.position.x + heading.x * cell * (step + note * 0.4), z: boss.position.z + heading.z * cell * (step + note * 0.4) }, slamRadius))
    },
    (_, player, note, notes) => grid(player).filter((_, index) => (note < notes - 1 ? index % 2 === 0 : index % 2 === 1)).map((square) => circle('slam', square, slamRadius)),
    (boss, player) => [line('beam', boss.position, headingBetween(boss.position, player), 28, 4)],
  ],
}
