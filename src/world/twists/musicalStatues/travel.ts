import { currentRealm } from '../../progress'
import type { TwistMoment } from '../twist'
import type { ClockBeat } from '../phraseClock'
import { anotherPlan } from './hedgePlans'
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
  const { lastCallBar } = rulesOfRealm(currentRealm(moment.battle))
  if (bar === lastCallBar - 1) drawNextPlan(state)
  if (bar === lastCallBar) callNextPlan(state)
}
