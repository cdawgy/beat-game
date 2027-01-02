import type { Point } from '../../world/maths'
import { aimed, circle, move, onward, wedge } from '../../world/strikeShapes'
import type { Enemy } from '../../world/state'
import type { Boss } from '../boss'

const coneReach = 16
const narrowest = 0.3
const widening = 0.9
const tossed = 4.5

const fallenBoxes = new WeakMap<Enemy, Point>()

export const walkingStack: Boss = {
  description: 'Pumps rings of bass that grow around it, blasts a horn line straight at you and turns it up: one cone of sound that opens wider on every note. At half its health its top box falls off and keeps blasting from the ground.',
  health: 1200, touchDamage: 15, strikeDamage: 26, radius: 2.6, hop: 0.4, shoveability: 0, worth: 0, comfortableDistance: 5, mostAtOnce: 1, turns: true,
  phrases: [
    move('bassBin', (boss, _, note) => [circle('slam', boss.position, 5 + 2 * note)]),
    move('hornLine', (boss, player) => [aimed('beam', (boss.isBelowHalf && fallenBoxes.get(boss)) || boss.position, player, 28, 2.2)]),
    move('turnItUp', (boss, _, note, notes, { aim }) => [wedge(boss.position, aim, narrowest + (widening * note) / Math.max(1, notes - 1), coneReach)]),
  ],
  step: (boss) => {
    if (boss.isBelowHalf && !fallenBoxes.has(boss)) fallenBoxes.set(boss, onward(boss.position, boss.facing + Math.PI / 2, tossed))
    return null
  },
}
