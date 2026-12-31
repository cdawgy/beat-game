import type { ClimbPlan } from './climb/climbMap'
import { heroOf } from './heroes'
import { kindAt, mapOf } from './mapOf'
import type { Point } from './maths'
import { kindCodes, type RealmMap } from './realmMap'
import type { Battle } from './state'
import { measureRooms } from './terrainShaping'

const beatsPerBar = 4
const refillRate = 6
const painPerBeat = 7

type DryLand = Pick<RealmMap, 'kinds' | 'rooms'>

const driedOut = new WeakMap<RealmMap, RealmMap>()
const driedLands = new WeakMap<ClimbPlan | Uint8Array, DryLand>()

const drain = (map: RealmMap): DryLand => {
  const kinds = map.kinds.map((kind) => (kind === kindCodes.deepWater || kind === kindCodes.shallowWater ? kindCodes.ground : kind))
  return { kinds, rooms: measureRooms(kinds) }
}

const dryLandOf = (map: RealmMap): DryLand => {
  const land = map.climb ?? map.kinds
  const dryLand = driedLands.get(land) ?? drain(map)
  driedLands.set(land, dryLand)
  return dryLand
}

const withoutWater = (map: RealmMap): RealmMap => {
  const known = driedOut.get(map)
  if (known) return known
  const dry = { ...map, ...dryLandOf(map) }
  driedOut.set(map, dry)
  return dry
}

export const canHover = (battle: Battle) => heroOf(battle).hoverSeconds !== null

export const groundUnderPlayer = (battle: Battle) => (canHover(battle) ? withoutWater(mapOf(battle)) : mapOf(battle))

export const painOfDeepWater = (battle: Battle, player: Point, from: number, to: number, seconds: number) => {
  const { hoverSeconds } = heroOf(battle)
  if (hoverSeconds === null) return 0
  if (kindAt(mapOf(battle), player) !== 'deepWater') {
    battle.hoverLeft = Math.min(hoverSeconds, battle.hoverLeft + seconds * refillRate)
    return 0
  }
  battle.hoverLeft = Math.max(0, battle.hoverLeft - seconds)
  const isOnBeat = Math.floor(to * beatsPerBar) > Math.floor(from * beatsPerBar)
  return battle.hoverLeft === 0 && isOnBeat ? painPerBeat : 0
}
