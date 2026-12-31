import { grid } from './mapFrame'
import type { Point } from './maths'
import { createNearestFirst } from './nearestFirst'
import { cellOf, centreOfCell } from './realmMap'
import { clearDisc } from './terrainPainting'

const stride = 2
const across = grid.cellsAcross / stride
const routeRadius = 4.6
const costOfKind = [7, 1.7, 1, 1, 10]
const neighbours = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, z]) => ({ x, z, length: Math.hypot(x, z) }))

const nodeOf = (point: Point) => Math.floor(cellOf(grid, point.z) / stride) * across + Math.floor(cellOf(grid, point.x) / stride)
const pointOf = (node: number): Point => ({
  x: centreOfCell(grid, (node % across) * stride) + grid.cellSize / 2,
  z: centreOfCell(grid, Math.floor(node / across) * stride) + grid.cellSize / 2,
})

const cheapestRoutes = (kinds: Uint8Array, from: Point, furthest: number) => {
  const costs = new Float32Array(across ** 2).fill(Infinity)
  const cameFrom = new Int32Array(across ** 2).fill(-1)
  const isSettled = new Uint8Array(across ** 2)
  const waiting = createNearestFirst()
  const first = nodeOf(from)
  costs[first] = 0
  waiting.add(first, 0)
  while (!waiting.isEmpty()) {
    const node = waiting.take()
    if (isSettled[node]) continue
    isSettled[node] = 1
    const column = node % across
    const row = Math.floor(node / across)
    for (const { x, z, length } of neighbours) {
      const next = (row + z) * across + column + x
      const point = pointOf(next)
      if (Math.hypot(point.x, point.z) > furthest) continue
      const cost = costs[node] + costOfKind[kinds[(row + z) * stride * grid.cellsAcross + (column + x) * stride]] * length
      if (cost >= costs[next]) continue
      costs[next] = cost
      cameFrom[next] = node
      waiting.add(next, cost)
    }
  }
  return cameFrom
}

export const carveRoutes = (kinds: Uint8Array, from: Point, destinations: Point[], furthest: number) => {
  const cameFrom = cheapestRoutes(kinds, from, furthest)
  for (const destination of destinations) {
    for (let node = nodeOf(destination); node >= 0; node = cameFrom[node]) clearDisc(kinds, pointOf(node), routeRadius, true)
  }
}

export const cellUnder = (point: Point) => cellOf(grid, point.z) * grid.cellsAcross + cellOf(grid, point.x)

export const reachableFrom = (rooms: Float32Array, from: Point, leastRoom: number) => {
  const { cellsAcross } = grid
  const isSeen = new Uint8Array(rooms.length)
  const waiting = [cellUnder(from)]
  isSeen[waiting[0]] = 1
  while (waiting.length) {
    const cell = waiting.pop()!
    for (const next of [cell - 1, cell + 1, cell - cellsAcross, cell + cellsAcross]) {
      if (isSeen[next] || !(rooms[next] >= leastRoom)) continue
      isSeen[next] = 1
      waiting.push(next)
    }
  }
  return isSeen
}

export const areAllReachable = (rooms: Float32Array, from: Point, destinations: Point[], leastRoom: number) => {
  const isSeen = reachableFrom(rooms, from, leastRoom)
  return destinations.every((point) => isSeen[cellUnder(point)])
}
