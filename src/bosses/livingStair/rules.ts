import { headingBetween } from '../../world/maths'
import { circle, line, move, nearby, onward, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { hurryTo } from '../footwork'

const coils = [0, 5, 10]
const treads = [0, 1, 2, 3, 4, 5]
const treadDepth = 5
const treadWidth = 16
const firstTread = 0.5
const comfortableDistance = 5
const hurryingDistance = 6.5

export const livingStair: Boss = {
  description: 'Rears up and falls along its whole length, drops loose steps around you, and lays itself out as a stair in which every other step gives way. At half its health its tail breaks off, and what is left is quicker.',
  health: 950, touchDamage: 15, strikeDamage: 22, radius: 2, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance, mostAtOnce: 1, turns: true,
  phrases: [
    move('fall', (boss, player) => {
      const heading = headingBetween(boss.position, player)
      return coils.map((along) => circle('slam', { x: boss.position.x + heading.x * (along + 4), z: boss.position.z + heading.z * (along + 4) }, 3.6))
    }),
    move('treads', (boss, _, note, __, { aim }) => treads.filter((tread) => tread % 2 === note % 2).map((tread) => line('beam', onward(boss.position, aim, firstTread + tread * treadDepth), turned(aim), treadDepth, treadWidth))),
    move('lash', (boss, player, note, notes) => (note === notes - 1 ? [line('dash', boss.position, headingBetween(boss.position, player), 24, 4.4)] : [circle('slam', player, 3.6), circle('slam', nearby(player, 9), 3.6)])),
  ],
  step: (boss, player, stride) => (boss.isBelowHalf ? hurryTo(boss.position, player, stride, hurryingDistance) : null),
}
