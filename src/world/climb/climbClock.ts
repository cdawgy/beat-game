import { mapBeforeAnyFall } from '../mapOf'
import { finishStep, type QuestMoment } from '../quests/questStep'
import type { RealmId } from '../realms'
import type { Battle } from '../state'
import { wavesPerIsland } from './climbMap'
import { prepareComingWave } from './fallenGround'

export type ClimbPhase = 'holding' | 'cracking' | 'falling'
export type Climb = { island: number; phase: ClimbPhase; phaseShare: number; wavesFallen: number; hasFallen: boolean; summitFallsAtBar: number | null }

const lastIsland = 2
const barsOfPhase: Record<ClimbPhase, number> = { holding: 16, cracking: 8, falling: wavesPerIsland }
const barsBeforePhase: Record<ClimbPhase, number> = { holding: 0, cracking: 16, falling: 24 }
const barsPerIsland = 32
const featOfClimbingWithoutFalling: Partial<Record<RealmId, string>> = { stormTemple: 'stormTempleWithoutFalling' }

export const beginClimb = (): Climb => ({ island: 0, phase: 'holding', phaseShare: 0, wavesFallen: 0, hasFallen: false, summitFallsAtBar: null })

export const finishClimb = (climb: Climb) => {
  Object.assign(climb, { island: lastIsland, phase: 'falling', phaseShare: 1, wavesFallen: (lastIsland + 1) * wavesPerIsland })
}

export const isLastPathOpen = ({ climb }: Battle) => climb?.island === lastIsland && climb.phase !== 'holding'

const dropNextWave = (climb: Climb, { events }: QuestMoment) => {
  climb.wavesFallen += 1
  events.groundFell = climb.wavesFallen
}

const startNextPhase = (climb: Climb, moment: QuestMoment) => {
  climb.phaseShare = 0
  if (climb.phase === 'holding') {
    climb.phase = 'cracking'
    moment.events.groundCracked = climb.island
  } else if (climb.phase === 'cracking') {
    climb.phase = 'falling'
    dropNextWave(climb, moment)
  } else {
    climb.phase = 'holding'
    climb.island += 1
    finishStep(moment, null)
    if (!moment.battle.quest.isComplete) return
    finishClimb(climb)
    const feat = featOfClimbingWithoutFalling[moment.map.realm.id]
    if (feat && !climb.hasFallen) moment.battle.feats.push(feat)
  }
}

const crossBarLine = (climb: Climb, moment: QuestMoment) => {
  const barsPassed = Math.floor(climb.phaseShare * barsOfPhase[climb.phase]) + 1
  if (barsPassed >= barsOfPhase[climb.phase]) startNextPhase(climb, moment)
  else {
    climb.phaseShare = barsPassed / barsOfPhase[climb.phase]
    if (climb.phase === 'falling') dropNextWave(climb, moment)
  }
  if (climb.phase !== 'falling') prepareComingWave(mapBeforeAnyFall(moment.battle), climb)
}

const followBar = (climb: Climb, bar: number) => {
  const bars = barsOfPhase[climb.phase]
  const share = (Math.floor(climb.phaseShare * bars) + bar - Math.floor(bar)) / bars
  climb.phaseShare = Math.max(climb.phaseShare, share)
}

export const advanceClimb = (moment: QuestMoment) => {
  const { battle: { climb, quest }, from, to } = moment
  if (!climb) return
  if (Math.floor(to) > Math.floor(from)) crossBarLine(climb, moment)
  if (quest.isComplete) return
  followBar(climb, to)
  quest.progressInStep = (barsBeforePhase[climb.phase] + climb.phaseShare * barsOfPhase[climb.phase]) / barsPerIsland
}
