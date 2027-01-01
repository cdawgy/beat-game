import { finishStep } from '../../../quests/questStep'
import type { TwistMoment } from '../../twist'
import { statuesOf } from '../state'

const fewestHushesForTheFeat = 3

export const rewardStillness = ({ battle }: TwistMoment) => {
  const state = statuesOf(battle)
  if (!state.hasFinishedObjective || state.isStillnessRewarded || state.eyeStrikes || state.hushes < fewestHushesForTheFeat) return
  state.isStillnessRewarded = true
  battle.feats.push('neverCaught')
}

export const winStep = (moment: TwistMoment) => {
  finishStep(moment, null)
  statuesOf(moment.battle).hasFinishedObjective = moment.battle.quest.isComplete
  rewardStillness(moment)
}
