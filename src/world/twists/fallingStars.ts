import { coolCraters, craterDamageShare } from '../fallingStars/craters'
import { landStars } from '../fallingStars/impacts'
import { callStars } from '../fallingStars/sky'
import { fallingStarsOf } from '../fallingStars/state'
import { raiseThrones, standThrones, watchThrones } from '../fallingStars/thrones'
import { distanceBetween } from '../maths'
import { isQuestOpen } from './questOpen'
import type { Twist } from './twist'

const reachOfWall = 12
const bodyReach = 0.22

export const fallingStars: Twist = {
  begin: (battle, map) => ({ kind: 'fallingStars', barsBegun: 0, stars: [], craters: [], thrones: raiseThrones(battle, map), nearbyShellHits: null, hasStruckByWall: false }),
  advance(moment) {
    const state = fallingStarsOf(moment.battle)
    if (!state) return
    coolCraters(state, moment.to - moment.from)
    landStars(state, moment)
    callStars(state, moment)
    watchThrones(state, moment)
  },
  ground(battle, map) {
    const state = fallingStarsOf(battle)
    return state ? standThrones(state, map) : map
  },
  damageShare(battle, enemy) {
    const state = fallingStarsOf(battle)
    return state ? craterDamageShare(state, enemy) : 1
  },
  whenHurt(battle, player, events) {
    const state = fallingStarsOf(battle)
    const { captive } = battle
    if (!state || !captive || distanceBetween(player, captive.cell.wall) > reachOfWall) return
    state.hasStruckByWall ||= events.landed.some(({ mark, centre, width }) => mark === 'gold' && distanceBetween(player, centre) < width + bodyReach)
  },
  opensCell: (battle) => fallingStarsOf(battle)?.hasStruckByWall ?? false,
  tally: (battle) => `${battle.quest.stepsDone} of ${battle.quest.stepsNeeded} thrones down`,
  hint(battle) {
    const hits = fallingStarsOf(battle)?.nearbyShellHits
    if (!isQuestOpen(battle)) return ''
    if (!hits) return 'Stand by a throne, wait for the mark, then step away'
    return `The shell needs ${hits === 1 ? '1 more star' : `${hits} more stars`}`
  },
}
