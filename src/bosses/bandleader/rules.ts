import { aimed, bearing, circle, line, move, onward, starburst, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const places = [-15, -9, -3, 3, 9, 15]
const spots = [0, 1, 2]
const spotStart = 13
const spotTravel = 26
const spotRadius = 4

export const spotBearing = (aim: number, spot: number) => aim + (spot * Math.PI) / spots.length
export const spotDistance = (spot: number, note: number, notes: number) => spotStart - (spotTravel * (note + spot / spots.length)) / Math.max(1, notes - 1)

export const bandleader: Boss = {
  description: 'Fills a fan of beams on the downbeat, sweeps three red spots across the stage, calls in waves of trumpets and breaks on the drums. At half his health the shadows of his band walk off, and he duels you alone.',
  health: 24000, touchDamage: 24, strikeDamage: 32, radius: 2.2, hop: 0.45, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1, turns: true,
  phrases: [
    move('downbeat', (boss, _, note, __, { aim }) => {
      const aside = Math.ceil(note / 2) * (note % 2 ? 0.4 : -0.4)
      return [line('beam', boss.position, turned(aim + aside), 40, 2.6)]
    }),
    move('followSpots', (_, __, note, notes, { aim, target }) => spots.map((spot) => circle('slam', onward(target, spotBearing(aim, spot), spotDistance(spot, note, notes)), spotRadius))),
    move('trumpetsPlease', (boss, _, note, __, { target, roll }) => {
      const toBoss = bearing(target, boss.position)
      const front = onward(target, toBoss, 16 - note * 3)
      const gap = Math.floor(roll * places.length)
      return places.filter((_, place) => place !== gap).map((aside) => circle('slam', onward(front, toBoss + Math.PI / 2, aside), 3))
    }),
    move('drumBreak', (boss, player, note, notes) => [circle('slam', player, 4), ...(note === notes - 1 ? starburst(boss.position, 8, 0) : [])]),
  ],
  belowHalf: [
    move('cuttingContest', (boss, player, note, _, { before }) => {
      const from = before[0]?.effect === 'leap' ? before[0].centre : boss.position
      return [note % 2 ? aimed('beam', from, player, 40, 3) : circle('leap', player, 5)]
    }),
  ],
}
