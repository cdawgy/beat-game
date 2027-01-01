import { aimed, bearing, circle, line, move, onward, turned, wedge } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { nextDashFrom } from '../footwork'

const slices = 6
const sliceTurn = (Math.PI * 2) / slices
const wheelReach = 15

const stamp = move('stamp', (boss, player, note, notes, { arena }) => {
  const from = nextDashFrom(boss, arena)
  const angle = bearing(from, player)
  const stamp = line('dash', from, turned(angle), 18, 2.4)
  return note === notes - 1 || boss.isBelowHalf ? [stamp, circle('slam', onward(from, angle, 18), note === notes - 1 ? 3 : 2.4)] : [stamp]
})

export const stiltFox: Boss = {
  description: 'Stamps across you on his stilts, throws his hat and cane, and spins the wheel of fortune: every other slice loses, and on the next note the others do. At half his health a stilt snaps, and he comes down hard at the end of every hop.',
  health: 1850, touchDamage: 13, strikeDamage: 18, radius: 1.6, hop: 0.7, shoveability: 0, worth: 0, comfortableDistance: 6, mostAtOnce: 1, turns: true,
  phrases: [
    stamp,
    move('wheel', (boss, _, note, __, { aim }) => [0, 2, 4].map((slice) => wedge(boss.position, aim + (slice + (note % 2)) * sliceTurn, sliceTurn / 2, wheelReach))),
    stamp,
    move('caneAndHat', (boss, player, note) => (note % 2 ? [-0.3, 0, 0.3].map((aside) => aimed('shot', boss.position, player, 24, 0.6, aside)) : [circle('slam', player, 4)])),
  ],
}
