import { distanceBetween, type Point } from '../maths'
import type { Battle, BattleEvents } from '../state'
import { activeRunes, dialReach, dialRuneCount, touchRadius, type Dial, type Rune, type RunesState } from './state'

const mostHeld = 12
const barsGoldLasts = 24
const barsUntilDialResets = 8
const turnedByBoss = 4

const turnRed = (rune: Rune) => (rune.isGold = false)

const dropWarning = (battle: Battle, rune: Rune) => {
  const { warning } = rune
  rune.warning = null
  if (warning && !warning.hasLanded) battle.strikes = battle.strikes.filter((strike) => strike !== warning)
}

const release = (state: RunesState, rune: Rune) => {
  const index = state.held.indexOf(rune)
  if (index >= 0) state.held.splice(index, 1)
}

const hold = (state: RunesState, rune: Rune) => {
  release(state, rune)
  state.held.push(rune)
  if (state.held.length > mostHeld) turnRed(state.held.shift()!)
}

const touch = (state: RunesState, battle: Battle, rune: Rune, events: BattleEvents) => {
  dropWarning(battle, rune)
  if (!rune.isGold) events.twist.push({ kind: 'runeTurned', position: { ...rune.position } })
  rune.isGold = true
  if (rune.dial >= 0) {
    const dial = state.dials[rune.dial]
    dial.lastTouched = dial.runes.indexOf(rune)
    return
  }
  rune.goldUntil = state.clock.time + barsGoldLasts
  hold(state, rune)
}

export const touchRunes = (state: RunesState, battle: Battle, player: Point, events: BattleEvents) => {
  for (const rune of activeRunes(state)) if (distanceBetween(player, rune.position) < touchRadius) touch(state, battle, rune, events)
}

const calmDial = (battle: Battle, { runes }: Dial) => runes.forEach((rune) => rune.isGold || dropWarning(battle, rune))

const resetDial = (dial: Dial) => {
  dial.runes.forEach(turnRed)
  dial.sounded = 0
  dial.barsAway = 0
}

export const fadeRunes = (state: RunesState, battle: Battle, player: Point, bars: number) => {
  for (let index = state.held.length - 1; index >= 0; index--) {
    if (state.held[index].goldUntil > state.clock.time) continue
    turnRed(state.held[index])
    state.held.splice(index, 1)
  }
  state.atDial = null
  for (const [index, dial] of state.dials.entries()) {
    const isNear = distanceBetween(player, dial.centre) < dialReach
    if (isNear && !dial.isDone) state.atDial = index
    if (dial.isDone || !dial.runes.some(({ isGold }) => isGold)) continue
    calmDial(battle, dial)
    dial.barsAway = isNear ? 0 : dial.barsAway + bars
    if (dial.barsAway > barsUntilDialResets) resetDial(dial)
    else if (dial.runes.filter(({ isGold }) => isGold).length < dialRuneCount) dial.sounded = 0
  }
}

export const turnBackByBoss = (state: RunesState, events: BattleEvents) => {
  for (const rune of state.held.splice(0, turnedByBoss)) {
    turnRed(rune)
    events.twist.push({ kind: 'bossTurned', position: { ...rune.position } })
  }
}
