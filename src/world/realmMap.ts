import type { ClimbPlan } from './climb/climbMap'
import type { Point } from './maths'
import type { Realm } from './realms/realm'

export type TerrainKind = 'deepWater' | 'shallowWater' | 'ground' | 'hill' | 'mountain'
export type Landmark = { position: Point; radius: number }
export type MapObstacle = { position: Point; radius: number; isLarge: boolean; turn: number }

export type RealmMap = {
  realm: Realm
  realmIndex: number
  seed: string
  radius: number
  cellSize: number
  cellsAcross: number
  kinds: Uint8Array
  heights: Float32Array
  rooms: Float32Array
  start: Point
  landmarks: Landmark[]
  shrines: Point[]
  obstacles: MapObstacle[]
  corridorEntrance: Point
  corridorWidth: number
  arena: Landmark
  arenaEntrance: Point
  exit: Point
  climb?: ClimbPlan
}

export const terrainKinds: TerrainKind[] = ['deepWater', 'shallowWater', 'ground', 'hill', 'mountain']
export const kindCodes = { deepWater: 0, shallowWater: 1, ground: 2, hill: 3, mountain: 4 } as const

export const cellOf = ({ cellSize, cellsAcross }: Pick<RealmMap, 'cellSize' | 'cellsAcross'>, coordinate: number) =>
  Math.floor(coordinate / cellSize + cellsAcross / 2)

export const centreOfCell = ({ cellSize, cellsAcross }: Pick<RealmMap, 'cellSize' | 'cellsAcross'>, cell: number) =>
  (cell + 0.5 - cellsAcross / 2) * cellSize
