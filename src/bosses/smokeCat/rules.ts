import { distanceBetween, headingBetween, type Point } from '../../world/maths'
import type { Enemy } from '../../world/state'
import { aimed, bearing, circle, line, move, onward, type Shape } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { nextDashFrom, wellInside } from '../footwork'

const widestRing = 10
const lastRing = 5
const trailLength = 22
const trailWidth = 3.5
const sitRadius = 5
const roomAtWall = 3
const rings = new WeakMap<Enemy, Point>()
const trails = new WeakMap<Enemy, { roll: number; lane: Shape }>()

export const smokeCat: Boss = {
  description: 'Leaps a star around you, closes rings of smoke and runs through you, and the smoke it leaves burns the way back. At half its health its collar snaps, it swells into loose smoke and lashes its tail.',
  health: 12500, touchDamage: 18, strikeDamage: 26, radius: 2, hop: 0.75, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1, turns: true,
  phrases: [
    move('nineLives', (_, player, note) => [circle('leap', onward(player, note * 2.51, 9), 4)]),
    move('smokeRing', (boss, player, note, notes, { before }) => {
      const centre = (before.length ? rings.get(boss) : undefined) ?? { ...player }
      rings.set(boss, centre)
      return Array.from({ length: 8 }, (_, puff) => circle('slam', onward(centre, (puff * Math.PI) / 4, widestRing - ((widestRing - lastRing) * note) / Math.max(1, notes - 1)), 3))
    }),
    move('smokeTrail', (boss, _, note, notes, start) => {
      const known = trails.get(boss)
      if (known?.roll !== start.roll) {
        const from = nextDashFrom(boss, start)
        const end = wellInside(onward(from, bearing(from, start.target), trailLength), start.arena, roomAtWall)
        const lane = line('dash', from, headingBetween(from, end), distanceBetween(from, end), trailWidth)
        trails.set(boss, { roll: start.roll, lane })
        return [lane]
      }
      const { centre, heading, length } = known.lane
      const along = Math.atan2(heading.x, heading.z)
      if (note >= notes - 1) return [circle('slam', onward(centre, along, length), sitRadius)]
      const part = length / Math.max(1, notes - 2)
      return [line('beam', onward(centre, along, part * Math.max(0, note - 1)), heading, part, trailWidth)]
    }),
  ],
  belowHalf: [
    move('tail', (boss, player, note) => [aimed('beam', boss.position, player, 26, 3, 1.2 - 0.6 * note)]),
  ],
}
