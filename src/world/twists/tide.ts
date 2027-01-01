import { bellHint, bellTally, bellTargets, hangBells, ringBells } from '../tide/bells'
import { floodSteps } from '../tide/clock'
import { floodStepsOf } from '../tide/flooding'
import { stingInTheFlood } from '../tide/sting'
import { turnTheTide } from '../tide/turning'
import { enemyPace, playerPace } from '../tide/wading'
import { isFlooded, tideOf } from '../tide/water'
import { createClock, waitClock } from './phraseClock'
import type { Twist } from './twist'

export const tide: Twist = {
  begin: (battle, map) => {
    const bells = map.realm.quest.kind === 'twist' ? map.landmarks : []
    return {
      kind: 'tide', clock: createClock(), water: 0, coming: 0, wetSince: null, stingDue: 0,
      floodSteps: floodStepsOf(map, bells, battle.captive?.cell.wall ?? null), bells: hangBells(bells),
    }
  },
  advance: (moment) => {
    const state = tideOf(moment.battle)
    if (!state) return
    turnTheTide(state, moment)
    ringBells(state, moment)
    stingInTheFlood(state, moment)
  },
  paceAt: playerPace,
  enemyPaceAt: enemyPace,
  sting: (battle) => tideOf(battle)?.stingDue ?? 0,
  isTimeToFree: (battle, player) => tideOf(battle)?.water === floodSteps && isFlooded(battle, player),
  targets: (battle) => {
    const state = tideOf(battle)
    return state ? bellTargets(state) : []
  },
  tally: bellTally,
  hint: (battle) => {
    const state = tideOf(battle)
    return state ? bellHint(state, battle) : ''
  },
  waitOut: (battle, bars) => {
    const state = tideOf(battle)
    if (!state) return
    waitClock(state.clock, bars)
    if (state.wetSince !== null) state.wetSince += bars
  },
}
