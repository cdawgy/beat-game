import { roomAt } from './mapOf'
import { headingBetween, type Point } from './maths'
import { createNearestFirst } from './nearestFirst'
import type { RealmMap } from './realmMap'
import { paceAt, wayOut } from './walking'

export type FlowField = { map: RealmMap; goal: Point; across: number; left: number; top: number; costs: Float32Array; nextCells: Int32Array; sees: Uint8Array }

const cellSize = 3
const leastRoom = 1
const clearRoom = 0.75
const comfortableRoom = 2.4
const squeezeCost = 0.8
const sightStep = 1.4
const furthestSight = 60
const cellsLookedAhead = 4
const neighbours = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, z]) => ({ x, z, length: Math.hypot(x, z) * cellSize }))

const centreOf = ({ across, left, top }: FlowField, cell: number): Point => ({ x: left + ((cell % across) + 0.5) * cellSize, z: top + (Math.floor(cell / across) + 0.5) * cellSize })

const cellUnder = ({ across, left, top }: FlowField, { x, z }: Point) => {
  const column = Math.floor((x - left) / cellSize)
  const row = Math.floor((z - top) / cellSize)
  return column < 0 || row < 0 || column >= across || row >= across ? -1 : row * across + column
}

const hasClearLine = (map: RealmMap, from: Point, to: Point, neededRoom = clearRoom) => {
  const distance = Math.hypot(to.x - from.x, to.z - from.z)
  if (distance > furthestSight) return false
  for (let walked = sightStep; walked < distance; walked += sightStep) {
    const share = walked / distance
    if (roomAt(map, { x: from.x + (to.x - from.x) * share, z: from.z + (to.z - from.z) * share }) < neededRoom) return false
  }
  return true
}

const spreadFromGoal = (map: RealmMap, field: FlowField) => {
  const { across, costs, nextCells, goal } = field
  const isSettled = new Uint8Array(costs.length)
  const waiting = createNearestFirst()
  const first = cellUnder(field, goal)
  costs[first] = 0
  waiting.add(first, 0)
  while (!waiting.isEmpty()) {
    const cell = waiting.take()
    if (isSettled[cell]) continue
    isSettled[cell] = 1
    const column = cell % across
    const row = Math.floor(cell / across)
    for (const { x, z, length } of neighbours) {
      if (column + x < 0 || row + z < 0 || column + x >= across || row + z >= across) continue
      const next = cell + z * across + x
      if (isSettled[next]) continue
      const centre = centreOf(field, next)
      const room = roomAt(map, centre)
      if (room < leastRoom || (room < cellSize * 2 && !hasClearLine(map, centre, centreOf(field, cell), leastRoom))) continue
      const squeeze = 1 + Math.max(0, 1 - room / comfortableRoom) * squeezeCost
      const cost = costs[cell] + (length * squeeze) / paceAt(map, centre)
      if (cost >= costs[next]) continue
      costs[next] = cost
      nextCells[next] = cell
      waiting.add(next, cost)
    }
  }
}

export const createFlowField = (map: RealmMap, goal: Point, reach: number): FlowField => {
  const across = Math.ceil((reach * 2) / cellSize) + 1
  const cells = across ** 2
  const field: FlowField = {
    map, goal: { ...goal }, across,
    left: goal.x - (across * cellSize) / 2, top: goal.z - (across * cellSize) / 2,
    costs: new Float32Array(cells).fill(Infinity), nextCells: new Int32Array(cells).fill(-1), sees: new Uint8Array(cells),
  }
  spreadFromGoal(map, field)
  for (let cell = 0; cell < cells; cell++) if (field.costs[cell] < Infinity && hasClearLine(map, centreOf(field, cell), goal)) field.sees[cell] = 1
  return field
}

const cheapestBeside = (field: FlowField, cell: number, isWanted: (beside: number) => boolean) => {
  let best = cell
  for (const { x, z } of neighbours) {
    const beside = cell + z * field.across + x
    if (field.costs[beside] < field.costs[best] && isWanted(beside)) best = beside
  }
  return best
}

const nearestOpenCell = (field: FlowField, point: Point) => {
  const cell = cellUnder(field, point)
  if (cell < 0 || field.costs[cell] < Infinity) return cell
  const inReach = cheapestBeside(field, cell, (beside) => hasClearLine(field.map, point, centreOf(field, beside)))
  return inReach === cell ? cheapestBeside(field, cell, () => true) : inReach
}

export const costToGoal = (field: FlowField, point: Point) => field.costs[nearestOpenCell(field, point)] ?? Infinity

export const seesGoal = (field: FlowField, point: Point) => field.sees[cellUnder(field, point)] === 1

const furthestClearCell = (field: FlowField, point: Point, from: number) => {
  let cell = field.nextCells[from] >= 0 ? field.nextCells[from] : from
  let furthest = cell
  for (let ahead = 1; ahead < cellsLookedAhead && field.nextCells[cell] >= 0; ahead++) {
    cell = field.nextCells[cell]
    if (!hasClearLine(field.map, point, centreOf(field, cell))) break
    furthest = cell
  }
  return hasClearLine(field.map, point, centreOf(field, furthest)) ? furthest : from
}

const awayFromWall = (map: RealmMap, point: Point): Point => (roomAt(map, point) < clearRoom ? wayOut(map, point) : null) ?? { x: 0, z: 0 }

export const headingToGoal = (field: FlowField, point: Point, goal: Point = field.goal): Point => {
  const cell = nearestOpenCell(field, point)
  const isLost = cell < 0 || field.costs[cell] === Infinity
  if (isLost || hasClearLine(field.map, point, goal)) return headingBetween(point, goal)
  const along = headingBetween(point, centreOf(field, furthestClearCell(field, point, cell)))
  const away = awayFromWall(field.map, point)
  return headingBetween({ x: 0, z: 0 }, { x: along.x + away.x, z: along.z + away.z })
}
