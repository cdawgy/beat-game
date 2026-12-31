import { createFlowField, type FlowField } from './flowField'
import { canHover } from './hovering'
import { nearestMainland } from './mainland'
import { mapOf } from './mapOf'
import type { Point } from './maths'
import type { Battle } from './state'

const pursuitReach = 60
const secondsBetweenRefreshes = 0.25

type Pursuit = { field: FlowField; realmIndex: number; drawnAt: number }
const pursuits = new WeakMap<Battle, Pursuit>()

export const pursuitField = (battle: Battle, player: Point): FlowField => {
  const known = pursuits.get(battle)
  if (known && known.realmIndex === battle.realmIndex && battle.secondsSurvived - known.drawnAt < secondsBetweenRefreshes) return known.field
  const map = mapOf(battle)
  const field = createFlowField(map, canHover(battle) && battle.stage === 'travelling' ? nearestMainland(map, player) : player, pursuitReach)
  pursuits.set(battle, { field, realmIndex: battle.realmIndex, drawnAt: battle.secondsSurvived })
  return field
}
