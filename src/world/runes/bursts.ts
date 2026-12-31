import { isBoss, traits } from '../creatures'
import { enemiesInCircle, strike } from '../combat'
import { distanceBetween, type Point } from '../maths'
import { stepsPerBar } from '../rhythm'
import type { Battle, Enemy } from '../state'
import { circle } from '../strikeShapes'
import { callHazard } from '../twists/hazards'
import type { TwistMoment } from '../twists/twist'
import { cycleFor, firesInBar } from './line'
import { activeRunes, burstRadius, dialRuneCount, goldRadius, isWorkedOn, type Rune, type RunesState } from './state'

const redDamage = 12
const goldDamage = 22
const goldDamagePerRealm = 6
const bossShare = 0.0025
const shove = 10
const reachOfLine = { x: 32, z: 26 }
const leastWarningBars = 0.5
const reachOfCall = 16
const reachOfSound = 20
const soundLevel = 1

const isInReach = (player: Point, { position }: Rune) => Math.abs(position.x - player.x) < reachOfLine.x && Math.abs(position.z - player.z) < reachOfLine.z

export const warnRedRunes = (state: RunesState, { battle, player, events }: TwistMoment, step: number) => {
  const time = step / stepsPerBar
  if (!firesInBar(cycleFor(state.isInArena), time + 1) || time + 1 - state.clock.time < leastWarningBars) return
  const note = ((step % stepsPerBar) + stepsPerBar) % stepsPerBar
  const runes = activeRunes(state)
    .filter((rune) => rune.step === note && !rune.isGold && isInReach(player.position, rune) && !isWorkedOn(state, rune))
  if (!runes.length) return
  const isHeard = runes.some(({ position }) => distanceBetween(position, player.position) < reachOfCall)
  callHazard(battle, runes.map(({ position }) => circle('slam', position, burstRadius)), state.clock.start! + time, redDamage, isHeard ? { sound: 'crusher', events } : undefined)
  const warnings = battle.strikes.slice(-runes.length)
  runes.forEach((rune, index) => (rune.warning = warnings[index]))
}

const damageOf = (battle: Battle, enemy: Enemy) => (isBoss(enemy) ? traits[enemy.kind].health * bossShare : goldDamage + goldDamagePerRealm * battle.realmIndex)

const burst = (state: RunesState, { battle, events }: TwistMoment, rune: Rune, bar: number) => {
  rune.burstAt = bar
  events.twist.push({ kind: 'runeBurst', position: { ...rune.position } })
  enemiesInCircle(battle, rune.position, goldRadius).forEach((enemy) => strike(battle, enemy, rune.position, damageOf(battle, enemy), shove, events))
  if (rune.dial < 0) return
  const dial = state.dials[rune.dial]
  if (!dial.isDone && dial.runes.every(({ isGold }) => isGold)) dial.sounded |= 1 << dial.runes.indexOf(rune)
}

export const soundGoldRunes = (state: RunesState, moment: TwistMoment, step: number) => {
  const time = step / stepsPerBar
  if (!firesInBar(cycleFor(state.isInArena), time)) return
  const note = ((step % stepsPerBar) + stepsPerBar) % stepsPerBar
  const bar = state.clock.start! + time
  const { position } = moment.player
  const runes = state.isInArena ? state.arena : state.field.filter((rune) => rune.dial >= 0 || isInReach(position, rune))
  let isHeard = false
  for (const rune of runes) {
    if (!rune.isGold || rune.step !== note) continue
    burst(state, moment, rune, bar)
    isHeard ||= distanceBetween(rune.position, position) < reachOfSound
  }
  if (isHeard) moment.events.cues.push({ voice: 'runeMines', bar, step: note, level: soundLevel })
}

export const isDialSounded = ({ sounded }: { sounded: number }) => sounded === (1 << dialRuneCount) - 1
