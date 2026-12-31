import { headingBetween, type Point } from '../../world/maths'
import { circle, line, nearby, starburst, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const bearingTo = (from: Point, to: Point) => {
  const { x, z } = headingBetween(from, to)
  return Math.atan2(x, z)
}

const offset = (from: Point, bearing: number, reach: number) => {
  const heading = turned(bearing)
  return { x: from.x + heading.x * reach, z: from.z + heading.z * reach }
}

const riverAndRainOfTheDragon = (boss: Point, player: Point, note: number) =>
  note % 2
    ? [circle('slam', player, 4), circle('slam', nearby(player, 10), 4), circle('slam', nearby(player, 14), 4)]
    : [line('beam', boss, headingBetween(boss, player), 30, 5.5)]

const surfOfTheTideKing = (boss: Point, player: Point, note: number) =>
  note % 2
    ? starburst(boss, 12, note * 0.26)
    : [circle('slam', player, 4.2), circle('slam', nearby(player, 9), 3.6), circle('slam', nearby(player, 12), 3.6)]

const fanOfTheWorldSerpent = (boss: Point, player: Point, note: number) =>
  Array.from({ length: 5 }, (_, ray) => line('beam', boss, turned(bearingTo(boss, player) + (ray - 2) * 0.34 + (note % 2) * 0.17), 30, 1.8))

const crownOfTheStarKing = (boss: Point, player: Point, note: number) =>
  note % 2 ? [circle('slam', player, 3.8)] : Array.from({ length: 6 }, (_, point) => line('beam', boss, turned((point / 6) * Math.PI * 2 + note * 0.26), 28, 1.7))

const darkButForOneGap = (boss: Point, player: Point, note: number) => {
  if (note > 0) return []
  const gap = bearingTo(player, boss) + (Math.random() < 0.5 ? 0.6 : -0.6)
  return [
    circle('slam', player, 4.5),
    ...Array.from({ length: 7 }, (_, index) => circle('slam', offset(player, gap + ((index + 1) / 8) * Math.PI * 2, 8), 4.3)),
    ...Array.from({ length: 4 }, (_, index) => circle('slam', offset(player, gap + Math.PI / 4 + (index / 4) * Math.PI * 2, 14.5), 4.2)),
  ]
}

export const theNight: Boss = {
  description: 'A cloak with no one in it. It remembers every great attack on your road, then puts out everything but one gap.',
  health: 24000, touchDamage: 24, strikeDamage: 32, radius: 3, hop: 0.4, shoveability: 0, worth: 0, comfortableDistance: 10, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => riverAndRainOfTheDragon(boss.position, player, note),
    (boss, player, note) => surfOfTheTideKing(boss.position, player, note),
    (boss, player, note) => fanOfTheWorldSerpent(boss.position, player, note),
    (boss, player, note) => crownOfTheStarKing(boss.position, player, note),
    (boss, player, note) => darkButForOneGap(boss.position, player, note),
  ],
}
