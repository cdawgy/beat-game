import type { Point } from '../../world/maths'
import { circle, line, move, onward, ring, turned } from '../../world/strikeShapes'
import type { Enemy } from '../../world/state'
import type { Boss } from '../boss'

const bells = 8
const nearest = 5
const ringStep = 3.6
const fistAside = 0.6
const fistReach = 8
const headReach = 14
export const thrownBell = 7

const bellRing = (centre: Point, radius: number, door: number) =>
  Array.from({ length: bells }, (_, bell) => bell)
    .filter((bell) => bell !== door % bells)
    .map((bell) => {
      const out = turned((bell / bells) * Math.PI * 2 + radius * 0.3)
      return circle('slam', { x: centre.x + out.x * radius, z: centre.z + out.z * radius }, 3)
    })

const ringsRound = ({ position, isBelowHalf }: Enemy, aim: number) => (isBelowHalf ? onward(position, aim, thrownBell) : position)

export const ringingColossus: Boss = {
  description: 'A giant with a bell for a head. Two fists, then the bell, and each ring it tolls has one door. At half its health it takes its head off and swings it, and its rings open where the bell lands.',
  health: 12500, touchDamage: 27, strikeDamage: 37, radius: 2.6, hop: 0.35, shoveability: 0, worth: 0, comfortableDistance: 10, mostAtOnce: 1, turns: true,
  phrases: [
    move('oneTwoToll', (boss, _, note, notes, { aim }) => {
      if (note < 2 && note < notes - 1) return [circle('slam', onward(boss.position, aim + (note * 2 - 1) * fistAside, fistReach), 5)]
      if (note < notes - 1) return [line('beam', boss.position, turned(aim), headReach, 5)]
      return [ring(onward(boss.position, aim, headReach), 3, 6.5)]
    }),
    move('ringsOut', (boss, _, note, __, { aim }) => bellRing(ringsRound(boss, aim), nearest + note * ringStep, note * 3)),
    move('tollOnYou', (boss, player, note, _, { aim }) => [...bellRing(ringsRound(boss, aim), note % 2 === 0 ? 6 : 13, note * 2), circle('slam', player, 3.2)]),
    move('ringsIn', (boss, _, note, notes, { aim }) => bellRing(ringsRound(boss, aim), nearest + (notes - 1 - note) * ringStep, note * 4)),
  ],
}
