import { distanceBetween, type Point } from '../../maths'
import { currentRealm } from '../../progress'
import { finishStep } from '../../quests/questStep'
import type { TwistMoment } from '../twist'
import type { ClockBeat } from '../phraseClock'
import { endFightHush, startFightHush } from './fight'
import { isInsideHall } from './lantern'
import { rulesOfRealm } from './realmRules'
import type { MusicalStatuesState } from './state'
import { swapHedges } from './travel'

const steeringThatMoves = 0.2
const tollPerBeat = 8
const beatsOfHush = 4
const cellReach = 20
const songsCellStaysOpen = 2
const hushesForTheFeat = 5

export const crownsNeeded = (battle: TwistMoment['battle']) => {
  const { firstStepCrowns, crownsPerStep } = rulesOfRealm(currentRealm(battle))
  return battle.quest.stepsDone === 0 ? firstStepCrowns : crownsPerStep
}

const awardCrown = (moment: TwistMoment, state: MusicalStatuesState) => {
  const { battle, player } = moment
  if (battle.quest.isComplete || !state.lanternHall || !isInsideHall(state.lanternHall, player.position)) return
  state.crowns += 1
  state.stepCrowns += 1
  moment.events.twist.push({ kind: 'crown', position: { ...player.position } })
  if (state.stepCrowns < crownsNeeded(battle)) return
  state.stepCrowns = 0
  finishStep(moment, null)
  if (battle.quest.isComplete && state.hushes >= hushesForTheFeat && !state.eyeStrikes) battle.feats.push('neverCaught')
}

const danceAtTheCell = ({ captive }: TwistMoment['battle'], position: Point, state: MusicalStatuesState) => {
  if (!captive || distanceBetween(position, captive.cell.wall) > cellReach) return
  state.dancedBeats += 1
  if (state.dancedBeats === beatsOfHush) state.openSongs = songsCellStaysOpen
}

export const startHush = (moment: TwistMoment, state: MusicalStatuesState, { at }: ClockBeat) => {
  const { battle } = moment
  const { isEyeOnlyWarningAtFirst, songBars } = rulesOfRealm(currentRealm(battle))
  state.isHushed = true
  state.hushStartBar = at
  state.hushes += 1
  state.dancedBeats = 0
  state.isEyeOnlyWarning = !state.isFighting && Boolean(isEyeOnlyWarningAtFirst) && state.clock.time < songBars
  battle.enemyShots = []
  battle.strikes = battle.strikes.filter((strike) => !strike.kind || strike.hasLanded || strike.hitBar < at)
  if (state.isFighting) startFightHush(moment, state)
  else awardCrown(moment, state)
}

export const hushBeat = ({ battle, player, events }: TwistMoment, state: MusicalStatuesState, { beat }: ClockBeat) => {
  if (player.steering <= steeringThatMoves) return
  danceAtTheCell(battle, player.position, state)
  if (beat === 1 || state.isEyeOnlyWarning) return
  state.toll += tollPerBeat
  state.eyeStrikes += 1
  events.twist.push({ kind: 'caught', position: { ...player.position } })
}

export const endHush = (moment: TwistMoment, state: MusicalStatuesState) => {
  state.isHushed = false
  state.openSongs = Math.max(0, state.openSongs - 1)
  if (state.isFighting) return endFightHush(moment, state)
  state.lanternHall = null
  swapHedges(moment, state)
}
