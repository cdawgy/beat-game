import { distanceBetween, type Point } from '../../world/maths'
import type { Enemy } from '../../world/state'
import { aimed, circle, move, nearby, starburst } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const starRadius = 2.8
const joinWidth = 2
const leastJoin = 0.5
const longestNoteGap = 0.9

const struck = new WeakMap<Enemy, { callBar: number; places: Point[] }>()

const strikeStar = (boss: Enemy, place: Point, note: number, callBar: number) => {
  const known = struck.get(boss)
  const carriesOn = note > 0 && known && callBar - known.callBar > 0 && callBar - known.callBar < longestNoteGap
  const places = [...(carriesOn ? known.places : []), { ...place }]
  struck.set(boss, { callBar, places })
  return places
}

const joined = (places: Point[]) => places.slice(1).flatMap((to, index) => {
  const from = places[index]
  const length = distanceBetween(from, to)
  return length > leastJoin ? [aimed('beam', from, to, length, joinWidth)] : []
})

export const starSmith: Boss = {
  description: 'An anvil for a chest. Every blow of his hammer throws a starburst, and he hammers stars into the floor and joins them up. At half his health his beard burns away and his hammer glows white.',
  health: 7000, touchDamage: 17, strikeDamage: 25, radius: 2, hop: 0.4, shoveability: 0, worth: 0, comfortableDistance: 7, mostAtOnce: 1, turns: true,
  phrases: [
    move('hammerAndSparks', (boss, player, note) => (note === 0 ? [circle('slam', boss.position, 4.5), ...starburst(boss.position, 9, player.x * 0.1)] : [circle('slam', player, 3.6)])),
    move('hotIron', (boss, player, note) => {
      const spot = boss.isBelowHalf ? player : nearby(player, 3)
      return [circle('slam', spot, 3.4), ...starburst(spot, boss.isBelowHalf ? 4 : 6, note * 0.5)]
    }),
    move('constellation', (boss, player, note, notes, { callBar }) => {
      const places = strikeStar(boss, player, note, callBar)
      return [circle('slam', player, starRadius), ...(note === notes - 1 ? joined(places) : [])]
    }),
  ],
}
