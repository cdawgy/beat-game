import { mapBeforeAnyFall } from '../mapOf'
import { clamp, distanceBetween } from '../maths'
import { spotsAround } from './openSpot'
import type { Rescue } from './rescue'

export const stoneReach = 1.9

const barsToHold = 1
const leavingReach = 18
const standing = { least: 5.5, most: 8.5, apart: 11 }
const nobody = -1

export const twinStones: Rescue = {
  place: 'openGround',
  begin: (battle, { centre }) => ({
    kind: 'stones', underfoot: nobody, shadowOn: nobody,
    stones: spotsAround(mapBeforeAnyFall(battle), centre, 2, standing, 'stones').map((position) => ({ position, barsHeld: 0, isHeld: false })),
  }),
  advance: ({ battle, captive, player, from, to }) => {
    const { task, needs } = captive
    if (task.kind !== 'stones') return false
    const hasTwin = Boolean(needs && battle.loadout[needs])
    const underfoot = task.stones.findIndex(({ position }) => distanceBetween(position, player.position) < stoneReach)
    if (task.underfoot !== nobody && underfoot !== task.underfoot) task.shadowOn = task.underfoot
    if (!hasTwin || distanceBetween(player.position, captive.cell.centre) > leavingReach) task.shadowOn = nobody
    task.underfoot = underfoot
    task.stones.forEach((stone, index) => {
      stone.isHeld = index === underfoot || index === task.shadowOn
      stone.barsHeld = clamp(stone.barsHeld + (stone.isHeld ? to - from : from - to), 0, barsToHold)
    })
    captive.share = task.stones.reduce((sum, { barsHeld }) => sum + barsHeld, 0) / (barsToHold * task.stones.length)
    return captive.share === 1
  },
  tally: ({ task }) => (task.kind === 'stones' ? `${task.stones.filter(({ isHeld }) => isHeld).length} of 2 stones held` : ''),
}
