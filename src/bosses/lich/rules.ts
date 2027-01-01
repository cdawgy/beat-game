import { circle, line, move, nearby, onward, starburst, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const barsApart = 4.6
const barWidth = 3
const barLength = 30
const blinkDistance = 9
const roomAtWall = 5

export const lich: Boss = {
  description: 'Fills the hall with soul bolts and fans of beams, and sends his skulls to build a cage around you: two bars, two more across them, and then the inside. At half his health he lets go of his staff and stops walking. He is simply somewhere else.',
  health: 6800, touchDamage: 16, strikeDamage: 24, radius: 1.6, hop: 0.5, shoveability: 0, worth: 0, comfortableDistance: 10, mostAtOnce: 1, turns: true,
  phrases: [
    move('souls', (boss, _, note) => starburst(boss.position, 9, note * 0.35)),
    move('cage', (_, _player, note, notes, { aim, target }) => {
      if (note === notes - 1) return [circle('slam', target, barsApart)]
      const along = aim + (note % 2 ? Math.PI / 2 : 0)
      return [-1, 1].map((side) => line('beam', onward(onward(target, along + Math.PI / 2, side * barsApart), along, -barLength / 2), turned(along), barLength, barWidth))
    }),
    move('graves', (_, player) => [circle('slam', player, 3.7), circle('slam', nearby(player, 8), 3.4)]),
    move('fan', (boss, player) => [-0.35, 0, 0.35].map((twist) => line('beam', boss.position, turned(Math.atan2(player.x - boss.position.x, player.z - boss.position.z) + twist), 26, 2))),
  ],
  step: ({ isBelowHalf }) => (isBelowHalf ? { x: 0, z: 0 } : null),
  beforePhrase: (boss, player, { roll, arena }) => {
    if (!boss.isBelowHalf) return
    const inHall = Array.from({ length: 12 }, (_, turn) => onward(player, (roll + turn / 12) * Math.PI * 2, blinkDistance)).find(({ x, z }) => Math.hypot(x - arena.position.x, z - arena.position.z) < arena.radius - roomAtWall)
    boss.position = inHall ?? { ...arena.position }
  },
}
