import { headingBetween, type Point } from '../../world/maths'
import { circle, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const stepFrom = (from: Point, heading: Point, along: number, aside = 0) => circle('slam', { x: from.x + heading.x * along + heading.z * aside, z: from.z + heading.z * along - heading.x * aside }, 3)

const towards = (from: Point, to: Point) => headingBetween(from, to)

export const puppetMaster: Boss = {
  description: 'Long hands over a little stage. His slams come in rows, like steps, and his puppets guard him.',
  health: 2700, touchDamage: 17, strikeDamage: 25, radius: 1.8, hop: 0.3, shoveability: 0, worth: 0, comfortableDistance: 10, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => [0, 1, 2].map((step) => stepFrom(boss.position, towards(boss.position, player), 4 + note * 4 + step * 5.5)),
    (boss, player, note) => [-2, -1, 0, 1, 2].map((place) => stepFrom(boss.position, towards(boss.position, player), 5 + note * 5.5, place * 6.5)),
    (boss, _, note) => [0, 1, 2, 3].map((hand) => ({ ...stepFrom(boss.position, turned(hand * (Math.PI / 2) + note * 0.45), 6 + note * 3.5) })),
  ],
  guards: { kind: 'footman', count: 2 },
}
