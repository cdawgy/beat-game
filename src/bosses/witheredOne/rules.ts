import { distanceBetween } from '../../world/maths'
import { aimed, bearing, circle, line, move, onward, starburst, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { nextDashFrom } from '../footwork'

const rootCount = 3
const rootWidth = 3
const rootSpread = 2.1
const longestRoot = 25
const shortestRoot = 6
const heartRadius = 5
const shortOfHeart = 3

export const witheredOne: Boss = {
  description: 'Turns its roots like spokes, drinks the ground around it, drops its dead branches on you and closes three roots from the rim on the place where you stood. At half its health its crown breaks off, and it pulls its roots out and comes for you.',
  health: 25500, touchDamage: 24, strikeDamage: 32, radius: 2.8, hop: 0.3, shoveability: 0, worth: 0, comfortableDistance: 7, mostAtOnce: 1, turns: true,
  phrases: [
    move('spokes', (boss, _, note) => Array.from({ length: 6 }, (_, root) => line('beam', boss.position, turned(root * 1.05 + note * 0.17), 38, 2.6))),
    move('drink', (boss, player, note, notes) => (note === notes - 1 ? Array.from({ length: 10 }, (_, sip) => circle('slam', onward(boss.position, (sip / 10) * Math.PI * 2, 12), 3.5)) : [circle('slam', player, 4)])),
    move('fallingBranches', (_, player) => {
      const angle = Math.random() * Math.PI * 2
      return [circle('slam', player, 5), circle('slam', onward(player, angle, 9), 5), circle('slam', onward(player, angle + Math.PI, 9), 5)]
    }),
    move('rootsClose', (_, __, note, notes, { aim, target, arena }) => {
      if (note === notes - 1) return [circle('slam', target, heartRadius)]
      return Array.from({ length: rootCount }, (_, root) => {
        const outward = aim + Math.PI + (root - 1) * rootSpread
        const away = distanceBetween(arena.position, target)
        const off = bearing(arena.position, target) - outward
        const toRim = Math.sqrt(Math.max(0, arena.radius ** 2 - (away * Math.sin(off)) ** 2)) - away * Math.cos(off)
        const length = Math.max(shortestRoot, Math.min(longestRoot, toRim))
        const part = (length - shortOfHeart) / (notes - 1)
        return line('beam', onward(target, outward, length - note * part), turned(outward + Math.PI), part, rootWidth)
      })
    }),
  ],
  belowHalf: [
    move('hunger', (boss, player, note, _, start) => {
      const from = nextDashFrom(boss, start)
      return note === 0 || note === 3 ? [aimed('dash', from, player, 26, 6)] : starburst(from, 12, note * 0.26)
    }),
  ],
}
