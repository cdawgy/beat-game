import { grid } from '../../mapFrame'
import { mapOf, roomAt } from '../../mapOf'
import { obstaclesNear } from '../../obstacleLookup'
import { groundUnderPlayer } from '../../hovering'
import { distanceBetween, type Point } from '../../maths'
import { kindCodes, cellOf, centreOfCell, type RealmMap } from '../../realmMap'
import { cellUnder, reachableFrom } from '../../routes'
import { measureRooms } from '../../terrainShaping'
import { traits } from '../../creatures'
import type { Battle } from '../../state'

export type Wall = { x: number; z: number; halfX: number; halfZ: number }

export const bodyRoom = 0.7
const walkerRoom = 0.5
const pickupRoom = 0.2
const clearRoom = 1
const mostLostCells = 6
const arenaMargin = 2

export const isInWall = ({ x, z, halfX, halfZ }: Wall, point: Point, margin = 0) => Math.abs(point.x - x) <= halfX + margin && Math.abs(point.z - z) <= halfZ + margin

const stamp = (kinds: Uint8Array, { x, z, halfX, halfZ }: Wall) => {
  for (let row = cellOf(grid, z - halfZ); row <= cellOf(grid, z + halfZ); row++) {
    if (row < 0 || row >= grid.cellsAcross || Math.abs(centreOfCell(grid, row) - z) > halfZ) continue
    for (let column = cellOf(grid, x - halfX); column <= cellOf(grid, x + halfX); column++) {
      if (column >= 0 && column < grid.cellsAcross && Math.abs(centreOfCell(grid, column) - x) <= halfX) kinds[row * grid.cellsAcross + column] = kindCodes.mountain
    }
  }
}

const reached = new WeakMap<RealmMap, Uint8Array>()

const reachedIn = (map: RealmMap) => {
  const known = reached.get(map) ?? reachableFrom(map.rooms, map.start, bodyRoom)
  reached.set(map, known)
  return known
}

const lostCells = (map: RealmMap, walled: RealmMap) => {
  const before = reachedIn(map)
  const after = reachableFrom(walled.rooms, map.start, bodyRoom)
  const lost: number[] = []
  for (let cell = 0; cell < before.length; cell++) if (before[cell] && !after[cell] && walled.rooms[cell] >= bodyRoom) lost.push(cell)
  return lost
}

const sealPockets = (map: RealmMap, walled: RealmMap) => {
  const lost = lostCells(map, walled)
  if (lost.length > mostLostCells) return walled
  for (const cell of lost) {
    walled.kinds[cell] = kindCodes.mountain
    walled.rooms[cell] = 0
  }
  return walled
}

const build = (map: RealmMap, walls: Wall[]) => {
  const kinds = map.kinds.slice()
  walls.forEach((wall) => stamp(kinds, wall))
  return sealPockets(map, { ...map, kinds, rooms: measureRooms(kinds) })
}

const built = new WeakMap<RealmMap, WeakMap<Wall[], RealmMap>>()

export const walledMap = (map: RealmMap, walls: Wall[]) => {
  const ofMap = built.get(map) ?? new WeakMap<Wall[], RealmMap>()
  built.set(map, ofMap)
  const known = ofMap.get(walls)
  if (known) return known
  const walled = build(map, walls)
  ofMap.set(walls, walled)
  return walled
}

const centreOfIndex = (cell: number): Point => ({ x: centreOfCell(grid, cell % grid.cellsAcross), z: centreOfCell(grid, Math.floor(cell / grid.cellsAcross)) })

export const cutOffCells = (map: RealmMap, walled: RealmMap) => {
  const lost = lostCells(map, walled)
  return lost.length > mostLostCells ? lost.map(centreOfIndex) : []
}

const nearby = [-grid.cellSize, 0, grid.cellSize]

export const canWalkHome = (map: RealmMap, { x, z }: Point) => nearby.some((east) => nearby.some((south) => reachedIn(map)[cellUnder({ x: x + east, z: z + south })] === 1))

export const isAmongTrees = (map: RealmMap, point: Point) => obstaclesNear(map, point).some(({ position, radius }) => distanceBetween(position, point) < radius + bodyRoom)

const nearestFree = (map: RealmMap, from: Point): Point => {
  const column = cellOf(grid, from.x)
  const row = cellOf(grid, from.z)
  const isReached = reachedIn(map)
  let best = map.start
  let shortest = Infinity
  for (let ring = 0; ring < grid.cellsAcross && (ring - 1) * grid.cellSize < shortest; ring++) {
    for (let south = -ring; south <= ring; south++) {
      for (let east = -ring; east <= ring; east += Math.abs(south) === ring ? 1 : ring * 2 || 1) {
        const cell = (row + south) * grid.cellsAcross + column + east
        if (!isReached[cell] || map.rooms[cell] < clearRoom) continue
        const spot = centreOfIndex(cell)
        const away = distanceBetween(spot, from)
        if (away >= shortest || isAmongTrees(map, spot)) continue
        best = spot
        shortest = away
      }
    }
  }
  return { ...best }
}

const moveOut = (map: RealmMap, position: Point, room: number) => {
  if (roomAt(map, position) >= room && canWalkHome(map, position)) return
  Object.assign(position, nearestFree(map, position))
}

export const reachableInArena = (map: RealmMap, { x, z }: Point) => {
  const spot = { x, z: Math.min(z, map.arenaEntrance.z - arenaMargin) }
  moveOut(map, spot, bodyRoom)
  return spot
}

export const evictFrom = (battle: Battle, player: Point) => {
  const map = mapOf(battle)
  moveOut(groundUnderPlayer(battle), player, bodyRoom)
  battle.enemies.forEach(({ kind, position }) => !traits[kind].flies && moveOut(map, position, walkerRoom))
  battle.pickups.forEach(({ position }) => moveOut(map, position, pickupRoom))
  battle.breakables.forEach(({ position }) => moveOut(map, position, walkerRoom))
}
