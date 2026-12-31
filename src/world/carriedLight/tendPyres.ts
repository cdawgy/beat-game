import { distanceBetween, type Point } from '../maths'
import { finishStep } from '../quests/questStep'
import { stepsPerBar } from '../rhythm'
import type { TwistMoment } from '../twists/twist'
import { isDueOnBarLine, isOfThisStage } from './light'
import type { CarriedLightState, Pyre } from './state'

export const reachOfPyre = { road: 4.5, arena: 4.5, great: 10 }
export const barsToLight = { road: 1, arena: 1, great: 4 }

const lightingCost = 0.2
const fadingShare = 0.25
const waveOfGreatPyre = 14

export const isBesideGreatPyre = (state: CarriedLightState, point: Point) =>
  state.pyres.some(({ kind, isLit, position }) => kind === 'great' && !isLit && distanceBetween(point, position) < reachOfPyre.great)

const kindle = (moment: TwistMoment, state: CarriedLightState, pyre: Pyre) => {
  pyre.isLit = true
  pyre.charge = 1
  moment.events.twist.push({ kind: 'pyreLit', position: { ...pyre.position } })
  if (pyre.kind !== 'great') return void (state.flame = Math.max(0, state.flame - lightingCost))
  state.flame = 1
  if (!moment.battle.quest.isComplete) finishStep(moment, pyre.landmark)
}

const tend = (moment: TwistMoment, state: CarriedLightState, pyre: Pyre) => {
  const { battle, player, from, to } = moment
  const bars = (to - from) / barsToLight[pyre.kind]
  const isBeside = distanceBetween(player.position, pyre.position) < reachOfPyre[pyre.kind]
  if (!isBeside) return void (pyre.charge = Math.max(0, pyre.charge - bars * fadingShare))
  if (pyre.kind === 'great' && !pyre.charge) battle.spawnsOwed += waveOfGreatPyre
  pyre.charge = Math.min(1, pyre.charge + bars)
  if (pyre.charge >= 1) kindle(moment, state, pyre)
}

export const tendPyres = (moment: TwistMoment, state: CarriedLightState) => {
  const { battle } = moment
  const { quest, stage } = battle
  if (stage === 'bossDefeated') return
  for (const pyre of state.pyres) {
    if (pyre.kind === 'great' && quest.isComplete && !pyre.isLit) Object.assign(pyre, { isLit: true, charge: 1 })
    if (!pyre.isLit && isOfThisStage(battle, pyre)) tend(moment, state, pyre)
  }
  if (quest.kind !== 'twist' || quest.isComplete) return
  quest.progressInStep = Math.max(0, ...state.pyres.filter(({ kind, isLit }) => kind === 'great' && !isLit).map(({ charge }) => charge))
}

const barsBetweenSnuffs = 16

const call = ({ events }: TwistMoment, voice: 'bossCall' | 'bossAnswer', bar: number) => {
  events.cues.push({ voice, bar, step: Math.round(bar * stepsPerBar) % stepsPerBar })
}

const chooseVictim = (state: CarriedLightState) => {
  const burning = state.pyres.flatMap((pyre, index) => (pyre.kind === 'arena' && pyre.isLit ? [index] : []))
  return burning.length ? burning[state.snuffed % burning.length] : null
}

export const snuffPyres = (moment: TwistMoment, state: CarriedLightState) => {
  const { battle, from, to, events } = moment
  if (battle.stage !== 'fightingBoss') return void (state.snuffing = null)
  state.bossBars += to - from
  if (state.snuffing) {
    if (!isDueOnBarLine(state.snuffing.atBar, from, to)) return
    const pyre = state.pyres[state.snuffing.pyre]
    Object.assign(pyre, { isLit: false, charge: 0 })
    events.twist.push({ kind: 'pyreOut', position: { ...pyre.position } })
    state.snuffing = null
    state.snuffed += 1
    return
  }
  if (state.bossBars < state.nextSnuffAt - 1) return
  state.nextSnuffAt += barsBetweenSnuffs
  const victim = chooseVictim(state)
  if (victim === null) return
  state.snuffing = { pyre: victim, atBar: Math.ceil(to) + 1 }
  call(moment, 'bossCall', state.snuffing.atBar - 1)
  call(moment, 'bossAnswer', state.snuffing.atBar)
}
