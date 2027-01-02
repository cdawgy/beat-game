import { aimed, arc, circle, move, onward } from '../../world/strikeShapes'
import { within } from '../aim'
import type { Boss } from '../boss'

const voices = [5, 9, 10, 10, 10]
const beyondTarget = 5
const waveStep = 10
const waveHollow = 3.5
const waveReach = 6.5

export const auroraWhale: Boss = {
  description: 'Sings rings that open wider and wider, sweeps her tail across you and lays a long wave of light across the ice. At half her health the horn on her brow breaks off, she rolls belly up and breaches.',
  health: 18500, touchDamage: 8, strikeDamage: 38, radius: 3, hop: 0.25, shoveability: 0, worth: 0, comfortableDistance: 10, mostAtOnce: 1, flies: true, turns: true,
  phrases: [
    move('song', (boss, _, note) => {
      const singing = voices[Math.min(note, voices.length - 1)]
      return Array.from({ length: singing }, (_, voice) => circle('slam', onward(boss.position, (voice / singing) * Math.PI * 2, 6 + note * 4), 2))
    }),
    move('fluke', (boss, player, note) => [aimed('beam', boss.position, player, 36, 3, 0.9 - note * 0.45)]),
    move('curtain', (_, __, note, notes, { aim, target }) => {
      const last = notes - 1
      const middle = onward(target, aim, beyondTarget)
      const centre = onward(middle, aim + Math.PI / 2, waveStep * (note - last / 2))
      const bend = Math.abs(note - Math.floor(last / 2)) % 2 ? aim : aim + Math.PI
      return [arc(centre, bend, Math.PI / 2, waveHollow, waveReach)]
    }),
  ],
  belowHalf: [
    move('breach', (_, player, note, notes) => (note === notes - 1 ? [circle('leap', player, 7)] : Array.from({ length: 3 }, () => circle('slam', within(player, 10), 2.6)))),
  ],
}
