import { headingBetween } from '../../world/maths'
import { circle, line, move, onward, riding, starburst, turned } from '../../world/strikeShapes'
import type { Enemy } from '../../world/state'
import type { Boss } from '../boss'
import { nextDashFrom, wellInside } from '../footwork'

const wheelLength = 20
const wheelWidth = 2.4
const armsLength = 9
const roomToDance = 2
const rushLength = 16
const shortRush = 10

const ends = new WeakMap<Enemy, number>()

export const twoDancers: Boss = {
  description: 'A blade and a cape, always facing each other across you. Their rushes cross where you stand, and they take hold across you and turn with you at the hub. At half their health the blade snaps, the cape is torn away, and both of them rush.',
  health: 1650, touchDamage: 17, strikeDamage: 25, radius: 1.4, hop: 0.7, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 2, opposes: true, turns: true,
  phrases: [
    move('rushes', (boss, player, _, __, start) => {
      const from = nextDashFrom(boss, start)
      return [line('dash', from, headingBetween(from, player), rushLength, 2.4)]
    }),
    move('flourish', (boss, player, note, _, start) => {
      if (boss.isBelowHalf) {
        if (note > 1) return [circle('slam', player, 3.6)]
        const from = nextDashFrom(boss, start)
        return [line('dash', from, headingBetween(from, player), shortRush, 2.4)]
      }
      if (note % 2) return [circle('slam', player, 3.6)]
      const heading = headingBetween(boss.position, player)
      const facing = Math.atan2(heading.x, heading.z)
      return [-0.45, 0.45].map((twist) => line('beam', boss.position, turned(facing + twist), 26, 1.6))
    }),
    move('rushAndSparks', (boss, player, note, _, start) => {
      const from = nextDashFrom(boss, start)
      return [line('dash', from, headingBetween(from, player), rushLength, 2.4), ...starburst(from, 6, note * 0.5)]
    }),
    move('wheel', (boss, _, note, notes, { aim, target, arena, before }) => {
      if (!before.length) ends.set(boss, 1 - (note % 2))
      const angle = aim + (note * Math.PI) / notes
      const end = onward(target, angle + (ends.get(boss) ?? 1 - (note % 2)) * Math.PI, armsLength)
      return [riding(line('beam', onward(target, angle, -wheelLength / 2), turned(angle), wheelLength, wheelWidth), wellInside(end, arena, roomToDance))]
    }),
  ],
}
