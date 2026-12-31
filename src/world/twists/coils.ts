import { feelCarried } from '../coils/carried'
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
    barsHeld: map.landmarks.map(() => 0), lastPlace: null, barsCarried: 0, wallOpenUntilBar: 0,
  }),
  advance: (moment) => {
    const state = coilsOf(moment.battle)
    if (!state) return
    state.anchorBar = Math.round(state.anchorBar)
    holdScales(state, moment)
    rollCoils(state, moment)
    carryWhatLies(moment)
    feelCarried(state, moment)
    hissBeforeTheTurn(state, moment)
  },
  push: pushOnPlayer,
  enemyPush: pushOnEnemy,
  spawnPressure: (battle) => ((coilsOf(battle)?.heldScale ?? -1) < 0 ? 1 : pressureWhileHolding),
  opensCell: (battle) => battle.previousBar < (coilsOf(battle)?.wallOpenUntilBar ?? 0),
  tally: scaleTally,
  hint: scaleHint,
  waitOut: (battle, bars) => {
    const state = coilsOf(battle)
    if (!state) return
    state.anchorBar += bars
    state.wallOpenUntilBar += bars
  },
}
