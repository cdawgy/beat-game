import { headingBetween, type Point } from '../../world/maths'
import { circle, line, move } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const cell = 7
const slamRadius = 3.2
const offsets = [-1, 0, 1]
const neighbours = [1, 3, 5, 7]

const grid = (player: Point) =>
  offsets.flatMap((row) => offsets.map((column) => ({ x: (Math.round(player.x / cell) + column) * cell, z: (Math.round(player.z / cell) + row) * cell })))

const shapesOfFour = [
  [[0, 0], [1, 0], [0, 1], [0, 2]],
  [[0, 0], [1, 0], [1, 1], [2, 0]],
  [[0, 0], [1, 0], [1, 1], [2, 1]],
  [[0, 0], [1, 0], [0, 1], [1, 1]],
]
const quarterTurns = [([x, z]: number[]) => [x, z], ([x, z]: number[]) => [z, -x], ([x, z]: number[]) => [-x, -z], ([x, z]: number[]) => [-z, x]]
const south = { x: 0, z: 1 }

const square = ({ x, z }: Point) => line('beam', { x, z: z - cell / 2 }, south, cell, cell)

const freeCell = ({ x, z }: Point) => neighbours[Math.abs(Math.round(x * 3 + z * 7)) % neighbours.length]

export const blockDragon: Boss = {
  description: 'A dragon built of cubes. It slams the floor square by square and always leaves one square free, and it throws its blocks in the shapes toy blocks come in. At half its health its wings tumble apart.',
  health: 6500, touchDamage: 20, strikeDamage: 20, radius: 2.8, hop: 0.45, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1, turns: true,
  phrases: [
    move('oneFree', (boss, player, note, notes) => grid(player).filter((_, index) => index !== freeCell(boss.position) && index % notes === note).map((place) => circle('slam', place, slamRadius))),
    move('walkingBlocks', (boss, player, note) => {
      const heading = headingBetween(boss.position, player)
      return [1, 2, 3].map((step) => circle('slam', { x: boss.position.x + heading.x * cell * (step + note * 0.4), z: boss.position.z + heading.z * cell * (step + note * 0.4) }, slamRadius))
    }),
    move('fourSquares', (boss, player, note, _, { roll }) => {
      const pick = Math.floor(roll * 64)
      const squares = shapesOfFour[(pick + note) % shapesOfFour.length].slice(0, boss.isBelowHalf ? 3 : 4)
      const turned = squares.map(quarterTurns[(Math.floor(pick / 4) + note) % quarterTurns.length])
      const [heldColumn, heldRow] = turned[(Math.floor(pick / 16) + note) % turned.length]
      return turned.map(([column, row]) => square({ x: (Math.round(player.x / cell) + column - heldColumn) * cell, z: (Math.round(player.z / cell) + row - heldRow) * cell }))
    }),
    move('chequers', (_, player, note, notes) => grid(player).filter((_, index) => (note < notes - 1 ? index % 2 === 0 : index % 2 === 1)).map((place) => circle('slam', place, slamRadius))),
  ],
}
