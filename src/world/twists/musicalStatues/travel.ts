import { mapOf } from '../../mapOf'
import { currentRealm } from '../../progress'
import type { TwistMoment } from '../twist'
import type { ClockBeat } from '../phraseClock'
import { anotherPlan } from './hedgePlans'
import { chooseLanternHall, moveLanternNextDoor } from './lantern'
import { rulesOfRealm } from './realmRules'
import type { MusicalStatuesState } from './state'
import { evictFrom } from './walls'

export const swapHedges = ({ battle, player }: TwistMoment, state: MusicalStatuesState) => {
  if (!state.coming) return
  state.plan = state.nextPlan
  state.walls = state.coming
  state.coming = null
  evictFrom(battle, player.position)
}

const drawNextPlan = (state: MusicalStatuesState) => (state.nextPlan = anotherPlan(state.plan))
const callNextPlan = (state: MusicalStatuesState) => (state.coming = state.plans[state.nextPlan])

export const travelBarLine = (moment: TwistMoment, state: MusicalStatuesState, { bar }: ClockBeat) => {
  const { battle, player } = moment
  const { lanternBar, lanternMovesBar, lastCallBar, hallsAway, midSwap } = rulesOfRealm(currentRealm(battle))
  if (midSwap) {
    if (bar === midSwap.drawBar) drawNextPlan(state)
    if (bar === midSwap.swapBar - 1) callNextPlan(state)
    if (bar === midSwap.swapBar) swapHedges(moment, state)
  }
  if (bar === lastCallBar - 1) drawNextPlan(state)
  if (bar === lastCallBar) callNextPlan(state)
  if (battle.quest.isComplete) state.lanternHall = null
  else if (bar === lanternBar) state.lanternHall = chooseLanternHall(mapOf(battle), player.position, hallsAway)
  else if (bar === lanternMovesBar && state.lanternHall) state.lanternHall = moveLanternNextDoor(mapOf(battle), state.lanternHall, player.position)
}
