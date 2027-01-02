import { distanceBetween, headingBetween } from '../../world/maths'
import { aimed, circle, line, move, starburst, turned } from '../../world/strikeShapes'
import type { Enemy } from '../../world/state'
import type { Boss } from '../boss'

const prismReach = 18
const fork = 0.55
const beyond = 1.5
const shardWidth = 1

const burst = ({ position, isBelowHalf }: Enemy, points: number, twist: number) =>
  isBelowHalf ? starburst(position, Math.ceil(points / 2), twist).map((shot) => ({ ...shot, width: shardWidth })) : starburst(position, points, twist)

export const splinter: Boss = {
  description: 'A star of living glass. One beam goes in and splits into colours where you stood, and its bursts grow more points. At half its health three points break off, and its bursts are fewer and wider.',
  health: 2700, touchDamage: 17, strikeDamage: 36, radius: 1.8, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1, flies: true, turns: true,
  phrases: [
    move('prism', (boss, _, note, notes, { aim, target }) => {
      if (note === 0) return [aimed('beam', boss.position, target, distanceBetween(boss.position, target) + beyond, 2.4)]
      if (note < notes - 1) return [-fork, fork].map((aside) => line('beam', target, turned(aim + aside), prismReach, 2))
      return [line('beam', target, headingBetween(boss.position, target), prismReach, 2), circle('slam', target, 3.5)]
    }),
    move('fourPoints', (boss, _, note) => burst(boss, 4, note * 0.4)),
    move('shards', (boss, player, note) => (note % 2 ? [circle('slam', player, 3.2)] : burst(boss, 6, -note * 0.3))),
    move('ninePoints', (boss, player, note) => (note % 2 ? [circle('slam', player, 3.2)] : burst(boss, 9, -note * 0.17))),
  ],
}
