import { arc, bearing, circle, line, move, onward, starburst, turned } from '../../world/strikeShapes'
import { distanceBetween, headingBetween } from '../../world/maths'
import { through, within } from '../aim'
import type { Boss } from '../boss'
import { nextDashFrom, wellInside } from '../footwork'

const palm = 5
const fingers = [-0.6, -0.2, 0.2, 0.6]
const fingerLength = 10
const fingerWidth = 2.2
const fistSpread = 0.8
const fistReach = 15
const farthestDash = 30
const roomAtWall = 2

export const oldNorthWind: Boss = {
  description: 'Breathes a gale through you, throws hail and lays a hand of frost on the ground: palm, fingers, fist. At half his health he straightens, looks up and leaves his ice behind.',
  health: 30000, touchDamage: 12, strikeDamage: 32, radius: 2.8, hop: 0.3, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1, flies: true, turns: true,
  phrases: [
    move('breath', (boss, player, note) => [note === 0 || note === 3 ? through('beam', player, bearing(boss.position, player), 42, 5) : circle('slam', player, 3.5)]),
    move('hail', (_, player, note) => (note % 2 ? Array.from({ length: 7 }, () => circle('slam', within(player, 13), 2.4)) : [circle('slam', player, 4)])),
    move('handOfFrost', (_, __, note, notes, { aim, target }) => {
      if (!note) return [circle('slam', target, palm)]
      if (note === notes - 1) return [arc(target, aim, fistSpread, palm, fistReach)]
      const pointing = aim + fingers[(note - 1) % fingers.length]
      return [line('beam', onward(target, pointing, palm), turned(pointing), fingerLength, fingerWidth)]
    }),
  ],
  belowHalf: [
    move('looksUp', (boss, player, note, _, start) => {
      const from = nextDashFrom(boss, start)
      if (note % 2) return starburst(from, 11, note * 0.29)
      const to = wellInside(onward(from, bearing(from, player), farthestDash), start.arena, roomAtWall)
      return [line('dash', from, headingBetween(from, to), distanceBetween(from, to), 5)]
    }),
  ],
}
