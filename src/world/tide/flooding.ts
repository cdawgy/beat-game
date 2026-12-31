import { distanceBetween, type Point } from '../maths'
import { cellOf, centreOfCell, kindCodes, type Landmark, type RealmMap } from '../realmMap'
import { floodSteps } from './clock'

const floodedShare = 1 / 3
const dryCorridorReach = 2
const dryArenaReach = 12
const bellShoreBeyondRadius = 2
const wallShore = 7
export const arenaShrinkPerStep = 2.5

const isOpen = (kind: number) => kind === kindCodes.shallowWater || kind === kindCodes.ground || kind === kindCodes.hill

const centreOf = (map: RealmMap, cell: number): Point => ({ x: centreOfCell(map, cell % map.cellsAcross), z: centreOfCell(map, Math.floor(cell / map.cellsAcross)) })

const canFlood = (map: RealmMap, cell: number) => {
  if (!isOpen(map.kinds[cell])) return false
  const point = centreOf(map, cell)
  return point.z > map.corridorEntrance.z + dryCorridorReach && distanceBetween(point, map.arena.position) > map.arena.radius + dryArenaReach
}

export const floodStepsOf = (map: RealmMap, bells: Landmark[], wall: Point | null) => {
  const cells = Array.from(map.kinds.keys()).filter((cell) => canFlood(map, cell))
  const heights = Float32Array.from(cells, (cell) => map.heights[cell]).sort()
  const levels = Array.from({ length: floodSteps }, (_, step) => heights[Math.floor((heights.length - 1) * floodedShare * ((step + 1) / floodSteps))])
  const steps = new Uint8Array(map.kinds.length)
  for (const cell of cells) {
    const point = centreOf(map, cell)
    const byHeight = levels.findIndex((level) => map.heights[cell] <= level) + 1
    if (bells.some((bell) => distanceBetween(point, bell.position) < bell.radius + bellShoreBeyondRadius)) steps[cell] = 1
    else steps[cell] = byHeight || (wall && distanceBetween(point, wall) < wallShore ? floodSteps : 0)
  }
  return steps
}

export const floodStepAt = (map: RealmMap, steps: Uint8Array, { x, z }: Point) => {
  const column = cellOf(map, x)
  const row = cellOf(map, z)
  return column < 0 || row < 0 || column >= map.cellsAcross || row >= map.cellsAcross ? 0 : steps[row * map.cellsAcross + column]
}

export const dryArenaRadius = (map: RealmMap, step: number) => map.arena.radius - step * arenaShrinkPerStep
