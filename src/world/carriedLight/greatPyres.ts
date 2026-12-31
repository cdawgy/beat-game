import { distanceBetween, type Point } from '../maths'
import type { QuestTarget } from '../quests/questTargets'
import type { Battle } from '../state'
import { isQuestOpen } from '../twists/questOpen'
import { lightOf } from './light'
import type { CarriedLightState } from './state'
import { isBesideGreatPyre } from './tendPyres'

const seekBelow = 0.4
const seekUntil = 0.85

export const chooseSeeking = (state: CarriedLightState) => {
  state.isSeekingPyre = state.flame < (state.isSeekingPyre ? seekUntil : seekBelow)
}

const aimAt = ({ position }: { position: Point }): QuestTarget => ({ position, kind: 'landmark' })

const nearestFirst = <Placed extends { position: Point }>(from: Point, places: Placed[]) =>
  [...places].sort((a, b) => distanceBetween(a.position, from) - distanceBetween(b.position, from))

export const targetsOfLight = (battle: Battle, player: Point): QuestTarget[] =>
  nearestFirst(player, lightOf(battle)?.pyres.filter(({ kind, isLit }) => kind === 'great' && !isLit) ?? []).map(aimAt)

export const refugeFromDark = (battle: Battle, player: Point): QuestTarget | null => {
  const state = lightOf(battle)
  if (!state?.isSeekingPyre || (state.flame > 0 && isBesideGreatPyre(state, player))) return null
  const [nearest] = nearestFirst(player, state.pyres.filter(({ kind, isLit }) => kind === 'road' || (kind === 'great' && isLit)))
  return nearest ? aimAt(nearest) : null
}

export const tallyOfLight = ({ quest }: Battle) => `${quest.stepsDone} of ${quest.stepsNeeded} great pyres lit`

export const hintOfLight = (battle: Battle) => {
  const state = lightOf(battle)
  if (!state) return ''
  if (state.flame <= 0) return 'Your flame is out. Find a pyre'
  if (state.pyres.some(({ kind, isLit, charge }) => kind === 'great' && !isLit && charge > 0)) return 'Stay beside the great pyre'
  if (state.isSeekingPyre) return 'Your flame is low. Stand by a pyre'
  return isQuestOpen(battle) ? 'Carry the flame to a great pyre' : ''
}
