import { aimed, circle, move, ring, wedge } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { nextDashFrom } from '../footwork'

const earSpread = 0.8
const earReach = 10
const trunkSpread = 0.45
const trunkReach = 13
const footRadius = 6
const stampRadius = 9
const legRoom = 4.5
const stampReach = 10

export const dustElephant: Boss = {
  description: 'Stamps where you stand, lowers his tusks and charges between two sprays of bone, and shakes off the dust with his ears, his trunk and then his foot. At half his health the dust blows off his bones, and you can stand against his legs.',
  health: 1300, touchDamage: 15, strikeDamage: 22, radius: 2.2, hop: 0.35, shoveability: 0, worth: 0, comfortableDistance: 4, mostAtOnce: 1, turns: true,
  phrases: [
    move('stamp', (boss, player, note, notes) => {
      const last = boss.isBelowHalf ? ring(boss.position, legRoom, stampReach) : circle('slam', boss.position, stampRadius)
      return [circle('slam', player, 5), ...(note === notes - 1 ? [last] : [])]
    }),
    move('rush', (boss, player, note, notes, start) => {
      const from = nextDashFrom(boss, start)
      return note === notes - 1 ? [aimed('dash', from, player, 30, 5)] : [-0.4, 0.4].map((aside) => aimed('shot', from, player, 20, 1, aside))
    }),
    move('earsTrunkFoot', (boss, _, note, notes, { aim }) => {
      if (note === 0) return [-1, 1].map((side) => wedge(boss.position, aim + (side * Math.PI) / 2, earSpread, earReach))
      return note === notes - 1 ? [circle('slam', boss.position, footRadius)] : [wedge(boss.position, aim, trunkSpread, trunkReach)]
    }),
  ],
}
