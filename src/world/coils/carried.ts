import { distanceBetween } from '../maths'
import type { TwistMoment } from '../twists/twist'
import { pushOnPlayer } from './flow'
import type { CoilsState } from './state'

const barsCarriedToCrack = 4
const barsWallStaysCracked = 8
const leastCarriedShare = 0.25

export const feelCarried = (state: CoilsState, { battle, player, from, to, seconds }: TwistMoment) => {
  const moved = state.lastPlace ? distanceBetween(state.lastPlace, player.position) : 0
  state.lastPlace = { ...player.position }
  if (!battle.barsStill) {
    state.barsCarried = 0
    return
  }
  const push = pushOnPlayer(battle, player.position)
  const carried = Math.hypot(push.x, push.z) * seconds
  if (carried && moved > carried * leastCarriedShare) state.barsCarried += to - from
  if (state.barsCarried >= barsCarriedToCrack) state.wallOpenUntilBar = to + barsWallStaysCracked
}
