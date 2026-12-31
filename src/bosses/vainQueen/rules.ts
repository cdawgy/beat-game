import { headingBetween } from '../../world/maths'
import { line, turned } from '../../world/strikeShapes'
import type { Point } from '../../world/maths'
import type { Boss } from '../boss'

const reach = 28
const half = reach / 2

const through = (point: Point, angle: number) => {
  const heading = turned(angle)
  return line('beam', { x: point.x - heading.x * half, z: point.z - heading.z * half }, heading, reach, 1.8)
}

export const vainQueen: Boss = {
  description: 'Her beams cross where you stand, and her reflections call the same shot from the far side of the room.',
  health: 7000, touchDamage: 17, strikeDamage: 25, radius: 1.7, hop: 0.4, shoveability: 0, worth: 0, comfortableDistance: 11, mostAtOnce: 1,
  phrases: [
    (_, player, note) => [through(player, Math.PI / 4 + note * 0.3), through(player, -Math.PI / 4 + note * 0.3)],
    (boss, player, note) => {
      const heading = headingBetween(boss.position, player)
      const reflection = { x: player.x * 2 - boss.position.x, z: player.z * 2 - boss.position.z }
      const beside = { x: player.x - heading.z * 12, z: player.z + heading.x * 12 }
      return (note % 2 === 0 ? [boss.position, reflection] : [beside]).map((from) => line('beam', from, headingBetween(from, player), reach, 1.8))
    },
    (boss, _, note) => [0, 1, 2, 3, 4, 5].map((spoke) => line('beam', boss.position, turned((spoke / 6) * Math.PI * 2 + note * 0.35), reach, 1.6)),
    (_, player, note) => {
      const across = note % 2 === 0
      return [0, 7].map((offset) => through(across ? { x: player.x, z: player.z + offset } : { x: player.x + offset, z: player.z }, across ? Math.PI / 2 : 0))
    },
  ],
}
