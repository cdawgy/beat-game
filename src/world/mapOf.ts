import { groundLeft } from './climb/fallenGround'
import { createMap } from './createMap'
import type { Point } from './maths'
import { currentRealm } from './progress'
import { cellOf, terrainKinds, type RealmMap, type TerrainKind } from './realmMap'
import type { Battle } from './state'
import { twistOf } from './twists/twistList'

const mostRemembered = 6
const remembered: RealmMap[] = []

export const sealedMapOf = (battle: Pick<Battle, 'seed' | 'levelId' | 'realmIndex'>): RealmMap => {
  const { seed, realmIndex } = battle
  const realm = currentRealm(battle)
  const known = remembered.find((map) => map.seed === seed && map.realm === realm && map.realmIndex === realmIndex)
  if (known) return known
  const made = createMap(seed, realm, realmIndex)
  const map = twistOf(battle)?.planMap?.(made) ?? made
  remembered.unshift(map)
  remembered.length = Math.min(mostRemembered, remembered.length)
  return map
}

type Whereabouts = Pick<Battle, 'seed' | 'levelId' | 'realmIndex'> & Partial<Pick<Battle, 'captive' | 'climb' | 'twist'>>

export const mapBeforeAnyFall = (battle: Whereabouts): RealmMap => (battle.captive?.isWallBroken ? battle.captive.cell.opened : sealedMapOf(battle))

const twistedGround = (battle: Whereabouts, map: RealmMap) => (battle.twist ? (twistOf(battle)?.ground?.(battle as Battle, map) ?? map) : map)

export const mapOf = (battle: Whereabouts): RealmMap => twistedGround(battle, groundLeft(mapBeforeAnyFall(battle), battle.climb?.wavesFallen ?? 0))

const isOffMap = ({ cellsAcross }: RealmMap, column: number, row: number) => column < 0 || row < 0 || column >= cellsAcross || row >= cellsAcross

export const kindAt = (map: RealmMap, point: Point): TerrainKind => {
  const column = cellOf(map, point.x)
  const row = cellOf(map, point.z)
  if (isOffMap(map, column, row)) return map.climb ? 'deepWater' : 'mountain'
  return terrainKinds[map.kinds[row * map.cellsAcross + column]]
}

const blend = (map: RealmMap, values: Float32Array, point: Point) => {
  const { cellSize, cellsAcross } = map
  const across = Math.min(cellsAcross - 1.001, Math.max(0, point.x / cellSize + cellsAcross / 2 - 0.5))
  const down = Math.min(cellsAcross - 1.001, Math.max(0, point.z / cellSize + cellsAcross / 2 - 0.5))
  const column = Math.floor(across)
  const row = Math.floor(down)
  const alongX = across - column
  const alongZ = down - row
  const corner = row * cellsAcross + column
  const near = values[corner] + (values[corner + 1] - values[corner]) * alongX
  const far = values[corner + cellsAcross] + (values[corner + cellsAcross + 1] - values[corner + cellsAcross]) * alongX
  return near + (far - near) * alongZ
}

export const heightAt = (map: RealmMap, point: Point): number => {
  const kind = kindAt(map, point)
  return !map.climb && (kind === 'deepWater' || kind === 'shallowWater') ? 0 : blend(map, map.heights, point)
}

export const roomAt = (map: RealmMap, point: Point): number => blend(map, map.rooms, point)
