import { pushOnEnemy, pushOnPlayer } from '../coils/flow'
import { holdScales, scaleHint, scaleTally } from '../coils/scales'
import { coilsOf, type CoilsState } from '../coils/state'
import { carryWhatLies, rollCoils } from '../coils/travel'
import { hissBeforeTheTurn } from '../coils/warning'
import type { Twist } from './twist'

const pressureWhileHolding = 1.2

export const coils: Twist = {
  begin: (battle, map): CoilsState => ({
    kind: 'coils', anchorBar: Math.ceil(battle.previousBar), travelled: 0, extraTravel: {}, heldScale: -1,
    barsHeld: map.landmarks.map(() => 0),
  }),
  advance: (moment) => {
    const state = coilsOf(moment.battle)
    if (!state) return
    state.anchorBar = Math.round(state.anchorBar)
    holdScales(state, moment)
    rollCoils(state, moment)
    carryWhatLies(moment)
    hissBeforeTheTurn(state, moment)
  },
  push: pushOnPlayer,
  enemyPush: pushOnEnemy,
  spawnPressure: (battle) => ((coilsOf(battle)?.heldScale ?? -1) < 0 ? 1 : pressureWhileHolding),
  tally: scaleTally,
  hint: scaleHint,
  waitOut: (battle, bars) => {
    const state = coilsOf(battle)
    if (!state) return
    state.anchorBar += bars
  },
}
