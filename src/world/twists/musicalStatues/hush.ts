import { currentRealm } from '../../progress'
import type { TwistMoment } from '../twist'
import type { ClockBeat } from '../phraseClock'
import { endFightHush, startFightHush } from './fight'
import { objectiveOf } from './objectives/objectiveList'
import { rewardStillness } from './objectives/winStep'
import { rulesOfRealm } from './realmRules'
import type { MusicalStatuesState } from './state'
import { swapHedges } from './travel'

const steeringThatMoves = 0.2
const tollPerBeat = 8

export const startHush = (moment: TwistMoment, state: MusicalStatuesState, { at }: ClockBeat) => {
  const { battle } = moment
  const { isEyeOnlyWarningAtFirst, songBars } = rulesOfRealm(currentRealm(battle))
  state.isHushed = true
  state.hushStartBar = at
  state.hushes += 1
  state.isEyeOnlyWarning = !state.isFighting && Boolean(isEyeOnlyWarningAtFirst) && state.clock.time < songBars
  battle.enemyShots = []
  battle.strikes = battle.strikes.filter((strike) => !strike.kind || strike.hasLanded || strike.hitBar < at)
  if (state.isFighting) startFightHush(moment, state)
  else objectiveOf(battle).atHush?.(moment, at)
}

export const hushBeat = ({ player, events }: TwistMoment, state: MusicalStatuesState, { beat }: ClockBeat) => {
  if (player.steering <= steeringThatMoves) return
  if (beat === 1 || state.isEyeOnlyWarning) return
  state.toll += tollPerBeat
  state.eyeStrikes += 1
  events.twist.push({ kind: 'caught', position: { ...player.position } })
}

export const endHush = (moment: TwistMoment, state: MusicalStatuesState) => {
  state.isHushed = false
  rewardStillness(moment)
  if (state.isFighting) return endFightHush(moment, state)
  const objective = objectiveOf(moment.battle)
  if (!moment.battle.quest.isComplete) objective.afterHush?.(moment)
  swapHedges(moment, state)
  objective.atNextSong?.(moment)
}
