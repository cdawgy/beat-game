import { isMiniBoss } from '../../creatures'
import { damageShared } from '../../combat'
import { distanceBetween } from '../../maths'
import { shareLost } from '../../powers'
import { finishStep } from '../../quests/questStep'
import type { Battle, BattleEvents, Enemy } from '../../state'
import type { TwistMoment } from '../twist'
import { litBy } from './lights'
import { rulesOfRealm } from './rules'
import type { SpotlightState } from './state'

const worth = { usual: 1, crusher: 3, miniBoss: 10 }
const boredAfterBars = 8
const lostClaps = 5
const distantClap = 0.25
const encoreBars = 1
const encoreStrength = 0.5

export const neededClaps = (battle: Battle) => {
  const { steps, house } = rulesOfRealm(battle)
  return steps[Math.min(steps.length - 1, battle.quest.stepsDone)] * house
}

const gainOf = (battle: Battle, state: SpotlightState, lit: number[], claps: number) => {
  if (!rulesOfRealm(battle).isChained) return claps
  const bar = Math.floor(state.clock.time)
  if (state.barClaps.bar !== bar) state.barClaps = { bar, lights: [], earned: 0, isDoubled: false }
  const round = state.barClaps
  const isSecond = !round.isDoubled && round.lights.length > 0 && !lit.some((light) => round.lights.includes(light))
  const owed = isSecond ? round.earned : 0
  round.isDoubled ||= isSecond
  round.lights.push(...lit)
  round.earned += claps
  return owed + claps * (round.isDoubled ? 2 : 1)
}

export const applaud = (battle: Battle, state: SpotlightState, enemy: Enemy, events: BattleEvents) => {
  const lit = litBy(state.lights, enemy.position)
  if (lit.length) state.outsideSinceBar = state.clock.time
  if (battle.stage !== 'travelling' || battle.quest.isComplete) return
  if (!lit.length || !state.isHeroOnStage) {
    if (state.isHeroInside) state.applause += distantClap
    return
  }
  const claps = gainOf(battle, state, lit, isMiniBoss(enemy) ? worth.miniBoss : enemy.kind === 'crusher' ? worth.crusher : worth.usual)
  state.applause += claps
  state.lastClapBar = state.clock.time
  events.twist.push({ kind: 'clap', position: { ...enemy.position }, value: claps })
}

export const boo = (battle: Battle, state: SpotlightState, events: BattleEvents) => {
  if (state.clock.time - state.lastClapBar < boredAfterBars) return
  state.lastClapBar += boredAfterBars
  if (!state.applause) return
  state.applause = Math.max(0, state.applause - lostClaps * rulesOfRealm(battle).house)
  events.twist.push({ kind: 'booed' })
}

export const takeBow = (moment: TwistMoment, state: SpotlightState) => {
  const { battle, player, events } = moment
  if (state.applause < neededClaps(battle)) return
  state.applause = 0
  state.lastClapBar = state.clock.time
  if (!state.hitThisStep) battle.feats.push('cleanSolo')
  state.hitThisStep = false
  state.encoreUntil = state.clock.time + encoreBars
  state.encored = new WeakSet()
  events.twist.push({ kind: 'encore', position: { ...player.position } })
  events.cues.push({ voice: 'encore', bar: moment.to + 0.0625, step: 1 })
  finishStep(moment, null)
}

export const playEncore = ({ battle, events }: TwistMoment, state: SpotlightState) => {
  if (state.clock.time >= state.encoreUntil) return
  for (const enemy of battle.enemies) {
    if (enemy.health <= 0 || state.encored.has(enemy) || !state.lights.some((light) => !light.isFalse && distanceBetween(light.position, enemy.position) <= light.radius)) continue
    state.encored.add(enemy)
    const damage = damageShared(battle, enemy, enemy.fullHealth * shareLost(enemy) * encoreStrength)
    enemy.health -= damage
    enemy.secondsFlashing = 0.11
    events.hits.push({ position: { ...enemy.position }, damage, isCritical: true })
  }
}
