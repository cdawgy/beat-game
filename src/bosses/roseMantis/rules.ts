import { headingBetween, type Point } from '../../world/maths'
import { arc, circle, line, move, turned, type PhraseStart } from '../../world/strikeShapes'
import type { Enemy } from '../../world/state'
import type { Boss } from '../boss'
import { hurryTo, nextDashFrom } from '../footwork'

const scytheInner = 4
const scytheOuter = 10
const scytheSide = 0.75
const lungeLength = 12
const lungeWidth = 3
const stalkingDistance = 3

const cross = (from: Point, start: number) => [0, 1, 2, 3].map((arm) => line('beam', from, turned(start + (arm * Math.PI) / 2), 28, 1.9))

const pounce = (boss: Enemy, player: Point, radius: number, start: PhraseStart) => {
  if (!boss.isBelowHalf) return circle('leap', player, radius)
  const from = nextDashFrom(boss, start)
  return line('dash', from, headingBetween(from, player), lungeLength, lungeWidth)
}

export const roseMantis: Boss = {
  description: 'Scythe arms and petal wings. She cuts the court into quarters, leaps on whoever is left, and reaps two crescents at arm\'s length, so stand against her. At half her health her petals fall, and her leaps become lunges.',
  health: 7000, touchDamage: 14, strikeDamage: 23, radius: 2.1, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance: 6, mostAtOnce: 1, turns: true,
  phrases: [
    move('quarters', (boss, _, note) => cross(boss.position, note * (Math.PI / 4))),
    move('leap', (boss, player, _, __, start) => [pounce(boss, player, 4, start)]),
    move('shears', (boss, player, note) => {
      const heading = headingBetween(boss.position, player)
      const facing = Math.atan2(heading.x, heading.z)
      const spread = note % 2 ? 0.2 : 0.55
      return [-spread, spread].map((twist) => line('beam', boss.position, turned(facing + twist), 28, 2))
    }),
    move('quartersAndLeap', (boss, player, note, notes, start) => (note === notes - 1 ? [pounce(boss, player, 4.5, start)] : [...cross(boss.position, note * 0.5), circle('slam', player, 3)])),
    move('reap', (boss, _, note, notes, { aim }) => {
      if (note === notes - 1) return [arc(boss.position, aim, scytheSide * 2, scytheInner, scytheOuter)]
      return [arc(boss.position, aim + (note ? scytheSide : -scytheSide), scytheSide, scytheInner, scytheOuter)]
    }),
  ],
  step: ({ isBelowHalf, position }, player, stride) => (isBelowHalf ? hurryTo(position, player, stride, stalkingDistance) : null),
}
