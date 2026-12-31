import { soundGoldRunes, warnRedRunes } from '../runes/bursts'
import { dialHint, dialTally, dialTargets, settleDials } from '../runes/dials'
import { fadeRunes, touchRunes, turnBackByBoss } from '../runes/holding'
import { cycleFor, eachStep } from '../runes/line'
import { placeArenaRunes, placeDials, placeFieldRunes } from '../runes/placing'
import { activeRunes, runesOf, type RunesState } from '../runes/state'
import { watchWall } from '../runes/wall'
import { stepsPerBar } from '../rhythm'
import { createClock, tickClock, waitClock } from './phraseClock'
import type { Twist, TwistMoment } from './twist'

const callLeadBars = 0.05
const barsPerBossPhrase = 8

const forget = (state: RunesState) => Object.assign(state, { calledStep: null, soundedStep: null })

const enterArena = (state: RunesState) => {
  state.isInArena = true
  state.held = []
  forget(state)
}

const keepWarningsOnTheLine = (state: RunesState) => {
  const { start } = state.clock
  if (start === null) return
  const beyondTheBar = Math.ceil(start - 1e-6) - start
  for (const { warning } of activeRunes(state)) {
    if (!warning || warning.hasLanded) continue
    warning.callBar += beyondTheBar
    warning.hitBar += beyondTheBar
  }
}

const sweep = (state: RunesState, moment: TwistMoment) => {
  state.calledStep = eachStep(state.calledStep, state.clock.time + callLeadBars, (step) => {
    if (state.isInArena && step > 0 && step % (barsPerBossPhrase * stepsPerBar) === 0) turnBackByBoss(state, moment.events)
    warnRedRunes(state, moment, step)
  })
  state.soundedStep = eachStep(state.soundedStep, state.clock.time, (step) => soundGoldRunes(state, moment, step))
}

export const runes: Twist = {
  begin(battle, map) {
    const dials = placeDials(map)
    return {
      kind: 'runes', clock: createClock(), field: placeFieldRunes(battle, map).concat(dials.flatMap((dial) => dial.runes)), arena: placeArenaRunes(map), dials, held: [],
      isInArena: false, calledStep: null, soundedStep: null, atDial: null, wallBar: 0, isWatchingWall: false, isWallEarned: false,
    }
  },
  advance(moment) {
    const { battle, player, events, from, to } = moment
    const state = runesOf(battle)
    if (!state) return
    keepWarningsOnTheLine(state)
    if (battle.stage === 'fightingBoss' && !state.isInArena) enterArena(state)
    tickClock(state.clock, cycleFor(state.isInArena), moment)
    if (battle.stage === 'bossDefeated') return
    touchRunes(state, battle, player.position, events)
    fadeRunes(state, battle, player.position, to - from)
    sweep(state, moment)
    watchWall(state, moment)
    settleDials(state, moment)
  },
  waitOut(battle, bars) {
    const state = runesOf(battle)
    if (!state) return
    waitClock(state.clock, bars)
    if (state.clock.start === null) forget(state)
  },
  opensCell: (battle) => runesOf(battle)?.isWallEarned ?? false,
  targets(battle, player) {
    const state = runesOf(battle)
    return state ? dialTargets(state, player) : []
  },
  tally(battle) {
    const state = runesOf(battle)
    return state ? dialTally(state) : ''
  },
  hint(battle) {
    const state = runesOf(battle)
    return state ? dialHint(state) : ''
  },
}
