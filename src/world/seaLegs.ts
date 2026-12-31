import { heal } from './combat'
import { heroOf } from './heroes'
import { kindAt, mapOf } from './mapOf'
import type { Point } from './maths'
import type { RealmMap } from './realmMap'
import type { Battle } from './state'
import { isFlooded, isStinging } from './tide/water'
import { paceAt } from './walking'

export const wadingPaceOf = (battle: Battle, map: RealmMap, point: Point) => (heroOf(battle).seaLegs ? 1 : paceAt(map, point))

export const restInShallows = (battle: Battle, player: Point, seconds: number) => {
  const { seaLegs } = heroOf(battle)
  if (!seaLegs || isStinging(battle)) return
  if (kindAt(mapOf(battle), player) === 'shallowWater' || isFlooded(battle, player)) heal(battle, seaLegs.healPerSecond * seconds)
}
