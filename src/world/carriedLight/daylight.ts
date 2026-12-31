import { nextRealm } from '../progress'
import type { Battle } from '../state'
import { burningPyres, lightOf } from './light'

const nightDepth = 0.95
const depthLostToPyres = 0.34
const depthLostPerRealm = 0.02

export const isMorning = (battle: Battle) => !!lightOf(battle) && battle.stage === 'bossDefeated' && !nextRealm(battle)

export const darknessOf = (battle: Battle) => {
  const state = lightOf(battle)
  if (!state || isMorning(battle)) return 0
  const inPlay = state.pyres.filter(({ kind }) => kind !== 'arena').length
  const lit = battle.stage === 'travelling' ? burningPyres(battle, state).length / Math.max(1, inPlay) : 0.5
  return nightDepth - lit * depthLostToPyres - battle.realmIndex * depthLostPerRealm
}
