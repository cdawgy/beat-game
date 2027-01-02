import type { Point } from '../../world/maths'
import { aimed, circle, line, move, onward, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { nextDashFrom } from '../footwork'

const cardWidth = 7
const cardLength = 9
const places = [{ across: -1, along: 1 }, { across: 1, along: 1 }, { across: 1, along: -1 }, { across: -1, along: -1 }]
const orders = [[0, 1, 2, 3], [2, 0, 3, 1], [1, 3, 0, 2], [3, 2, 1, 0]]

export const turnedCard = (roll: number, note: number) => orders[Math.floor(roll * orders.length) % orders.length][note % places.length]

export const cardPlace = (target: Point, aim: number, card: number) => {
  const { across, along } = places[card]
  const edge = onward(target, aim + Math.PI / 2, (across * cardWidth) / 2)
  return { edge, heading: along > 0 ? aim : aim + Math.PI, centre: onward(edge, aim, (along * cardLength) / 2) }
}

export const cardSharp: Boss = {
  description: 'Deals fans of cards, plays the three-card trick underfoot and lays four cards round you, which he turns over one at a time. At half his health his deck scatters, he folds himself thin and dashes.',
  health: 5400, touchDamage: 18, strikeDamage: 26, radius: 1.3, hop: 0.7, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1, turns: true,
  phrases: [
    move('deal', (boss, player, note) => [0, 1, 2, 3].map((card) => aimed('shot', boss.position, player, 28, 1, -0.6 + 0.4 * card + (note % 2 ? 0.2 : 0)))),
    move('threeCardTrick', (_, player, note, notes) => [...[0, 1, 2].map((card) => circle('slam', onward(player, card * 2.09, 7), 4)), ...(note === notes - 1 ? [circle('slam', player, 4)] : [])]),
    move('fourCards', (_, __, note, ___, { aim, target, roll }) => {
      const { edge, heading } = cardPlace(target, aim, turnedCard(roll, note))
      return [line('beam', edge, turned(heading), cardLength, cardWidth)]
    }),
  ],
  belowHalf: [
    move('fold', (boss, player, _, __, start) => [aimed('dash', nextDashFrom(boss, start), player, 30, 2)]),
  ],
}
