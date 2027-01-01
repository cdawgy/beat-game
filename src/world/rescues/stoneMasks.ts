import { mapBeforeAnyFall } from '../mapOf'
import { distanceBetween } from '../maths'
import { spotsAround } from './openSpot'
import type { Rescue } from './rescue'

export const blowsPerMask = 6

const maskCount = 3
const blowReach = 4.6
const standing = { least: 14, most: 30, apart: 18 }

export const stoneMasks: Rescue = {
  place: 'openGround',
  workReach: standing.most + 4,
  begin: (battle, { centre }) => ({
    kind: 'masks',
    masks: spotsAround(mapBeforeAnyFall(battle), centre, maskCount, standing, 'masks').map((position) => ({ position, blowsLeft: blowsPerMask })),
  }),
  advance: ({ captive: { share } }) => share === 1,
  whenAttacked: ({ captive, player, events }) => {
    const { task } = captive
    if (task.kind !== 'masks') return
    const mask = task.masks.find(({ position, blowsLeft }) => blowsLeft && distanceBetween(position, player) < blowReach)
    if (!mask) return
    mask.blowsLeft -= 1
    if (!mask.blowsLeft) events.smashed.push({ ...mask.position })
    captive.share = task.masks.filter(({ blowsLeft }) => !blowsLeft).length / maskCount
  },
  tally: ({ task }) => (task.kind === 'masks' ? `${task.masks.filter(({ blowsLeft }) => !blowsLeft).length} of ${maskCount} masks broken` : ''),
}
