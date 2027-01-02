import { headingBetween, type Point } from '../../world/maths'
import { arc, bearing, circle, line, move, nearby, onward, ring, starburst, turned } from '../../world/strikeShapes'
import type { Landmark } from '../../world/realmMap'
import type { Boss } from '../boss'
import { toward } from '../footwork'

const beyondFires = 22
const heartReach = 11.5
const firstDark = 8
const roomAtFire = 0.3
const circlingReach = 10
const circlingLead = 0.5
const circlingPace = 0.6

const riverAndRainOfTheDragon = (boss: Point, player: Point, note: number) =>
  note % 2
    ? [circle('slam', player, 4), circle('slam', nearby(player, 10), 4), circle('slam', nearby(player, 14), 4)]
    : [line('beam', boss, headingBetween(boss, player), 30, 5.5)]

const surfOfTheTideKing = (boss: Point, player: Point, note: number) =>
  note % 2
    ? starburst(boss, 12, note * 0.26)
    : [circle('slam', player, 4.2), circle('slam', nearby(player, 9), 3.6), circle('slam', nearby(player, 12), 3.6)]

const fanOfTheWorldSerpent = (boss: Point, player: Point, note: number) =>
  Array.from({ length: 5 }, (_, ray) => line('beam', boss, turned(bearing(boss, player) + (ray - 2) * 0.34 + (note % 2) * 0.17), 30, 1.8))

const crownOfTheStarKing = (boss: Point, player: Point, note: number) =>
  note % 2 ? [circle('slam', player, 3.8)] : Array.from({ length: 6 }, (_, point) => line('beam', boss, turned((point / 6) * Math.PI * 2 + note * 0.26), 28, 1.7))

const lastLights = ({ position, radius }: Landmark, note: number, notes: number) => {
  const rim = ring(position, beyondFires, radius + 2)
  const heart = circle('slam', position, heartReach)
  const between = [0, 1, 2, 3].map((quarter) => arc(position, (quarter * Math.PI) / 2, Math.PI / 4 - roomAtFire, heartReach, beyondFires))
  if (note === notes - 1) return [heart, ...between, rim]
  return [[rim], [circle('slam', position, firstDark)], [heart], between][Math.min(note, 3)]
}

export const theNight: Boss = {
  description: 'A cloak with no one in it. It remembers every great attack on your road, then the dark closes in stages until only the places of the four fires are left. At half its health its eye opens and its crown of dead stars drops away.',
  health: 24000, touchDamage: 24, strikeDamage: 32, radius: 3, hop: 0.4, shoveability: 0, worth: 0, comfortableDistance: 10, mostAtOnce: 1, turns: true,
  phrases: [
    move('dragonsRiver', (boss, player, note) => riverAndRainOfTheDragon(boss.position, player, note)),
    move('tideKingsSurf', (boss, player, note) => surfOfTheTideKing(boss.position, player, note)),
    move('serpentsFan', (boss, player, note) => fanOfTheWorldSerpent(boss.position, player, note)),
    move('starKingsCrown', (boss, player, note) => crownOfTheStarKing(boss.position, player, note)),
    move('lastLights', (_, __, note, notes, { arena }) => lastLights(arena, note, notes)),
  ],
  step: ({ isBelowHalf, position }, _, stride, { arena }) => (isBelowHalf ? toward(position, onward(arena.position, bearing(arena.position, position) + circlingLead, circlingReach), stride * circlingPace) : null),
}
