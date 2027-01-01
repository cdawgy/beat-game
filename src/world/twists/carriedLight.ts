import { isMorning } from '../carriedLight/daylight'
import { burnFlame, feedFlame, shakeFlame } from '../carriedLight/flame'
import { chooseSeeking, hintOfLight, refugeFromDark, tallyOfLight, targetsOfLight } from '../carriedLight/greatPyres'
import { damageShareInLight, lightOf } from '../carriedLight/light'
import { placePyres } from '../carriedLight/placePyres'
import type { CarriedLightState } from '../carriedLight/state'
import { snuffPyres, tendPyres } from '../carriedLight/tendPyres'
import type { Twist } from './twist'

const secondsOfSunrise = 7
const pressureAtGreatPyre = 1.3

export const carriedLight: Twist = {
  begin: (battle, map): CarriedLightState => ({
    kind: 'carriedLight',
    flame: 1,
    regained: 0,
    bearer: { ...map.start },
    pyres: placePyres(map, battle.captive?.cell.wall),
    isSeekingPyre: false,
    biteAtBar: null,
    bite: 0,
    bossBars: 0,
    nextSnuffAt: 16,
    snuffing: null,
    snuffed: 0,
  }),
  advance: (moment) => {
    const state = lightOf(moment.battle)
    if (!state) return
    Object.assign(state.bearer, moment.player.position)
    tendPyres(moment, state)
    snuffPyres(moment, state)
    burnFlame(moment, state)
    chooseSeeking(state)
  },
  sting: (battle) => lightOf(battle)?.bite ?? 0,
  damageShare: damageShareInLight,
  whenSlain: (battle) => {
    const state = lightOf(battle)
    if (state) feedFlame(state)
  },
  whenHurt: (battle) => {
    const state = lightOf(battle)
    if (state) shakeFlame(state)
  },
  spawnPressure: (battle) => (lightOf(battle)?.pyres.some(({ kind, isLit, charge }) => kind === 'great' && !isLit && charge > 0) ? pressureAtGreatPyre : 1),
  isTimeToFree: (battle) => lightOf(battle)?.flame === 0,
  targets: targetsOfLight,
  detour: refugeFromDark,
  tally: tallyOfLight,
  hint: hintOfLight,
  secondsBeforeResult: (battle) => (isMorning(battle) ? secondsOfSunrise : 0),
  waitOut: (battle, bars) => {
    const state = lightOf(battle)
    if (!state) return
    if (state.biteAtBar !== null) state.biteAtBar += bars
    if (state.snuffing) state.snuffing.atBar += bars
  },
}
