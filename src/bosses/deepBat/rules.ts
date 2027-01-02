import { distanceBetween, headingBetween } from '../../world/maths'
import { bearing, circle, line, move, onward, starburst, wedge } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { hurryTo, nextDashFrom, wellInside } from '../footwork'

const clapReach = 18
const clapOpening = 1.2
const clapSpread = 0.22
const meetingSpread = 0.28
const swoopLength = 34
const huntingDistance = 6
const huntingPace = 1.6

export const deepBat: Boss = {
  description: 'Sends out calls, strikes where it heard you and where you are now, and claps its wings shut on you, the outside first. At half its health its ears fold flat, it drops low and swoops.',
  health: 12500, touchDamage: 16, strikeDamage: 22, radius: 2, hop: 0.7, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1, flies: true, turns: true,
  phrases: [
    move('call', (boss, _, note) => starburst(boss.position, 10, note * 0.31)),
    move('answer', (_, player, __, ___, { before }) => {
      const heard = before.at(-1)?.centre
      return [...(heard ? [circle('slam', heard, 4)] : []), circle('slam', player, 4)]
    }),
    move('wingClap', (boss, _, note, notes, { aim }) => {
      if (note === notes - 1) return [wedge(boss.position, aim, meetingSpread, clapReach)]
      const side = Math.max(clapSpread, clapOpening * (1 - note / (notes - 1)))
      return [-side, side].map((aside) => wedge(boss.position, aim + aside, clapSpread, clapReach))
    }),
  ],
  belowHalf: [
    move('swoop', (boss, player, note, _, start) => {
      const swoop = start.before.find(({ effect }) => effect === 'dash')
      if (note % 2 && swoop) return [circle('slam', swoop.centre, 3), circle('slam', onward(swoop.centre, Math.atan2(swoop.heading.x, swoop.heading.z), swoop.length), 3)]
      const from = nextDashFrom(boss, start)
      const to = wellInside(onward(from, bearing(from, player), swoopLength), start.arena, 2)
      return [line('dash', from, headingBetween(from, to), distanceBetween(from, to), 4)]
    }),
  ],
  step: ({ isBelowHalf, position }, player, stride) => (isBelowHalf && distanceBetween(position, player) > huntingDistance + 1 ? hurryTo(position, player, stride * huntingPace, huntingDistance) : null),
}
