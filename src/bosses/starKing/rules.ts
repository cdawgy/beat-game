import { headingBetween } from '../../world/maths'
import { circle, line, move, nearby, onward, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { hurryTo } from '../footwork'

const crownPoints = 6
const nearRing = { reach: 7, from: 0, turns: 0.5, radius: 3.4 }
const farRing = { reach: 13, from: Math.PI / 2, turns: -0.35, radius: 4 }
const walkingDistance = 6

const around = (count: number, turn: number) => Array.from({ length: count }, (_, index) => turned((index / count) * Math.PI * 2 + turn))

export const starKing: Boss = {
  description: 'A small man under an enormous burning crown. Beams from every point of it, and four small stars that fall around him, two near and two far in turn. At half his health half the points break off and he comes down to walk at you.',
  health: 24000, touchDamage: 24, strikeDamage: 32, radius: 1.8, hop: 0.45, shoveability: 0, worth: 0, comfortableDistance: 10, mostAtOnce: 1, turns: true,
  phrases: [
    move('crownBeams', (boss, player, note) => (note % 2 ? [circle('slam', player, 3.8)] : around(boss.isBelowHalf ? crownPoints / 2 : crownPoints, note * 0.26).map((heading) => line('beam', boss.position, heading, 28, 1.7)))),
    move('ownStars', (boss, _, note, __, { aim }) => {
      const { reach, from, turns, radius } = note % 2 ? farRing : nearRing
      return [0, Math.PI].map((opposite) => circle('slam', onward(boss.position, aim + from + turns * note + opposite, reach), radius))
    }),
    move('fanAndSlam', (boss, player, note) => {
      const aim = headingBetween(boss.position, player)
      const facing = Math.atan2(aim.x, aim.z)
      return [...[-0.7, 0, 0.7].map((spread) => line('beam', boss.position, turned(facing + spread + (note % 2 ? 0.35 : 0)), 28, 2)), circle('slam', nearby(player, 9), 4)]
    }),
    move('fullCrown', (boss, player, note, notes) => (note === notes - 1
      ? around(boss.isBelowHalf ? crownPoints : crownPoints * 2, 0).map((heading) => line('beam', boss.position, heading, 28, 1.2))
      : [circle('slam', player, 4), circle('slam', nearby(player, 9), 3.6), circle('slam', boss.position, 6)])),
  ],
  step: ({ isBelowHalf, position }, player, stride) => (isBelowHalf ? hurryTo(position, player, stride, walkingDistance) : null),
}
