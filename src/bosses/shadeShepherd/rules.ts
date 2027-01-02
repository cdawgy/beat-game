import { aimed, arc, bearing, circle, line, move, nearby, onward, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const shaftAside = 3.5
const shaftWidth = 2.2
const pastYou = 5
const hookHollow = 2
const hookReach = 5
const pullLength = 10
const pullWidth = 3

export const hookSide = (roll: number) => (roll < 0.5 ? -1 : 1)

export const shadeShepherd: Boss = {
  description: 'A tall crook and an empty hood. Calls its flock of shades, sweeps the wood with a slow fan of beams, and reaches past you with its crook to hook you and pull. At half its health the hook snaps off, and it is only a staff.',
  health: 2700, touchDamage: 21, strikeDamage: 31, radius: 1.5, hop: 0.45, shoveability: 0, worth: 0, comfortableDistance: 11, mostAtOnce: 1, turns: true,
  phrases: [
    move('slowFan', (boss, player, note, notes) => [aimed('beam', boss.position, player, 28, 1.8, (note - (notes - 1) / 2) * 0.42)]),
    move('twoAndThree', (boss, player, note) => (note % 2 ? [-0.3, 0.3] : [-0.6, 0, 0.6]).map((spread) => aimed('beam', boss.position, player, 26, 1.6, spread))),
    move('shades', (_, player) => [circle('slam', player, 3.2), circle('slam', nearby(player, 9), 3)]),
    move('crook', (boss, player, note, notes, { aim, target, roll }) => {
      if (note === 0) {
        const past = onward(target, aim + (hookSide(roll) * Math.PI) / 2, shaftAside)
        const length = Math.hypot(past.x - boss.position.x, past.z - boss.position.z) + pastYou
        return [line('beam', boss.position, turned(bearing(boss.position, past)), length, shaftWidth)]
      }
      if (boss.isBelowHalf) return [aimed('beam', onward(player, bearing(player, boss.position), pullLength / 2), player, pullLength, pullWidth)]
      const bend = onward(target, aim, pastYou)
      if (note < notes - 1) return [arc(bend, aim, Math.PI / 2, hookHollow, hookReach)]
      return [line('beam', onward(bend, aim, (hookHollow + hookReach) / 2), turned(aim + Math.PI), pullLength, pullWidth)]
    }),
  ],
  guards: { kind: 'footman', count: 1 },
}
