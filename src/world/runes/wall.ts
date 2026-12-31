import { distanceBetween } from '../maths'
import type { TwistMoment } from '../twists/twist'
import { cycleFor, firesInBar } from './line'
import type { RunesState } from './state'

const besideWall = 4.6

export const watchWall = (state: RunesState, { battle, player }: TwistMoment) => {
  const { captive } = battle
  if (!captive || captive.isWallBroken || state.isWallEarned || state.isInArena) return
  const isBeside = !state.held.length && distanceBetween(player.position, captive.cell.wall) < besideWall
  const bar = Math.floor(state.clock.time)
  if (bar !== state.wallBar) {
    state.isWallEarned = state.isWatchingWall && isBeside
    state.wallBar = bar
    state.isWatchingWall = isBeside && firesInBar(cycleFor(false), bar)
  } else state.isWatchingWall &&= isBeside
}
