import { circle, turned } from '../../world/strikeShapes'
import type { Point } from '../../world/maths'
import type { Boss } from '../boss'

const bells = 8
const nearest = 5
const ringStep = 3.6

const ring = (centre: Point, radius: number, door: number, size = 3) =>
  Array.from({ length: bells }, (_, bell) => bell)
    .filter((bell) => bell !== door % bells)
    .map((bell) => {
      const out = turned((bell / bells) * Math.PI * 2 + radius * 0.3)
      return circle('slam', { x: centre.x + out.x * radius, z: centre.z + out.z * radius }, size)
    })

export const ringingColossus: Boss = {
  description: 'A giant with a bell for a head. Each note opens another ring around it, so move in or out with the toll.',
  health: 12500, touchDamage: 19, strikeDamage: 27, radius: 2.6, hop: 0.35, shoveability: 0, worth: 0, comfortableDistance: 10, mostAtOnce: 1,
  phrases: [
    (boss, _, note) => ring(boss.position, nearest + note * ringStep, note * 3),
    (boss, _, note, notes) => ring(boss.position, nearest + (notes - 1 - note) * ringStep, note * 4),
    (boss, player, note) => [...ring(boss.position, note % 2 === 0 ? 6 : 13, note * 2), circle('slam', player, 3.2)],
    (boss, player, note) => (note % 2 === 0 ? ring(boss.position, 8 + note * 2.5, note) : ring(player, 7, note * 5)),
  ],
}
