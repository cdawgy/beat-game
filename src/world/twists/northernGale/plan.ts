import { grid } from '../../mapFrame'
import { distanceBetween, type Point } from '../../maths'
import { cellOf, centreOfCell, kindCodes, type Landmark, type MapObstacle, type RealmMap } from '../../realmMap'
import { createRandom, type Random } from '../../seededRandom'
import { visitDisc } from '../../terrainPainting'
import { lowestHill, measureRooms } from '../../terrainShaping'
import { rulesOfRealm } from './realmRules'

export type Gate = { landmark: number; position: Point; axis: Point }

export const lane = { before: 50, after: 15, halfWidth: 7, start: 45 }
export const gateStoneRadius = 1.5
const directions = 16
const furthestLand = 138
const stoneRadius = 1.7
const passingRoom = 2.6
const scatterReach = 126
const roadStep = 18
const roadAside = 9

const gates = new WeakMap<RealmMap, Gate[]>()

export const gatesOf = (map: RealmMap): Gate[] => gates.get(map) ?? []

export const along = (from: Point, axis: Point, point: Point) => (point.x - from.x) * axis.x + (point.z - from.z) * axis.z
export const across = (from: Point, axis: Point, point: Point) => (point.x - from.x) * axis.z - (point.z - from.z) * axis.x
export const offset = (from: Point, axis: Point, forward: number, aside = 0): Point => ({ x: from.x + axis.x * forward + axis.z * aside, z: from.z + axis.z * forward - axis.x * aside })

const cellAt = (point: Point) => cellOf(grid, point.z) * grid.cellsAcross + cellOf(grid, point.x)
const isBlocking = (kind: number) => kind === kindCodes.mountain || kind === kindCodes.deepWater

const openness = (kinds: Uint8Array, from: Point, axis: Point) => {
  let open = 0
  for (let forward = -lane.before; forward <= lane.after; forward += 2.5) {
    for (let aside = -lane.halfWidth; aside <= lane.halfWidth; aside += 3.5) {
      const point = offset(from, axis, forward, aside)
      if (Math.hypot(point.x, point.z) < furthestLand && !isBlocking(kinds[cellAt(point)])) open += 1
    }
  }
  return open
}

const bestAxis = (kinds: Uint8Array, from: Point): Point => {
  const axes = Array.from({ length: directions }, (_, index) => {
    const angle = (index / directions) * Math.PI * 2
    return { x: Math.sin(angle), z: Math.cos(angle) }
  })
  const scores = axes.map((axis) => openness(kinds, from, axis))
  return axes[scores.indexOf(Math.max(...scores))]
}

const inOrder = (map: RealmMap): number[] => {
  const all = map.landmarks.map((_, index) => index)
  const nearestOf = (to: Point, from: number[]) => from.reduce((best, index) => (distanceBetween(map.landmarks[index].position, to) < distanceBetween(map.landmarks[best].position, to) ? index : best))
  if (all.length < 3) return all
  const third = nearestOf(map.corridorEntrance, all)
  const first = nearestOf(map.start, all.filter((index) => index !== third))
  return [first, ...all.filter((index) => index !== first && index !== third), third]
}

const isInLane = ({ position, axis }: Gate, point: Point, margin: number) => {
  const forward = along(position, axis, point)
  return forward > -lane.before - margin && forward < lane.after + margin && Math.abs(across(position, axis, point)) < lane.halfWidth + margin
}

const clearLane = (kinds: Uint8Array, heights: Float32Array, gate: Gate, level: number) => {
  for (let forward = -lane.before; forward <= lane.after; forward += grid.cellSize) {
    visitDisc(offset(gate.position, gate.axis, forward), lane.halfWidth, (cell) => {
      if (!isBlocking(kinds[cell])) return
      const x = centreOfCell(grid, cell % grid.cellsAcross)
      const z = centreOfCell(grid, Math.floor(cell / grid.cellsAcross))
      if (Math.hypot(x, z) > furthestLand) return
      heights[cell] = level
      kinds[cell] = level >= lowestHill ? kindCodes.hill : kindCodes.ground
    })
  }
}

const stone = (position: Point, turn: number): MapObstacle => ({ position, radius: stoneRadius, isLarge: true, turn })

type Placing = { map: RealmMap; gates: Gate[]; kinds: Uint8Array; rooms: Float32Array; obstacles: MapObstacle[]; random: Random }

const mayStand = ({ map, gates, kinds, rooms, obstacles }: Placing, point: Point, spacing: number) => {
  if (Math.hypot(point.x, point.z) > furthestLand) return false
  const cell = cellAt(point)
  return (
    !isBlocking(kinds[cell]) && rooms[cell] >= stoneRadius + passingRoom &&
    point.z > map.corridorEntrance.z + 6 && distanceBetween(point, map.start) > 12 && distanceBetween(point, map.corridorEntrance) > 17 &&
    gates.every((gate) => !isInLane(gate, point, stoneRadius)) &&
    map.landmarks.every((landmark: Landmark) => distanceBetween(point, landmark.position) > landmark.radius + 2) &&
    map.shrines.every((shrine) => distanceBetween(point, shrine) > 7) &&
    obstacles.every((other) => distanceBetween(other.position, point) > (other.radius >= 1 ? spacing : 6))
  )
}

const lineTheRoad = (placing: Placing) => {
  const { map, gates, obstacles, random } = placing
  const stops = [map.start, ...gates.map(({ position }) => position), map.corridorEntrance]
  let side = 1
  stops.slice(1).forEach((to, index) => {
    const from = stops[index]
    const length = distanceBetween(from, to)
    const axis = { x: (to.x - from.x) / length, z: (to.z - from.z) / length }
    for (let forward = roadStep; forward < length; forward += roadStep) {
      side = -side
      const point = offset(from, axis, forward, roadAside * side)
      if (mayStand(placing, point, 8)) obstacles.push(stone(point, random() * Math.PI * 2))
    }
  })
}

const scatterStones = (placing: Placing, spacing: number) => {
  for (let z = -scatterReach; z <= scatterReach; z += spacing) {
    for (let x = -scatterReach; x <= scatterReach; x += spacing) {
      const turn = placing.random() * Math.PI * 2
      for (let attempt = 0; attempt < 5; attempt++) {
        const point = { x: x + (placing.random() - 0.5) * spacing * 0.6, z: z + (placing.random() - 0.5) * spacing * 0.6 }
        if (!mayStand(placing, point, spacing * 0.55)) continue
        placing.obstacles.push(stone(point, turn))
        break
      }
    }
  }
}

export const planGale = (map: RealmMap): RealmMap => {
  if (!map.landmarks.length) return map
  const planned = inOrder(map).map((landmark) => {
    const { position } = map.landmarks[landmark]
    return { landmark, position, axis: bestAxis(map.kinds, position) }
  })
  const kinds = map.kinds.slice()
  const heights = map.heights.slice()
  planned.forEach((gate) => clearLane(kinds, heights, gate, heights[cellAt(gate.position)]))
  const rooms = measureRooms(kinds)
  const random = createRandom(`${map.seed}:${map.realmIndex}:gale`)
  const kept = map.obstacles.filter(({ position, radius }) => planned.every((gate) => !isInLane(gate, position, radius)))
  const sheltering = planned.flatMap((gate) => [-4.5, 4.5].map((aside) => stone(offset(gate.position, gate.axis, -lane.start - 3, aside), random() * Math.PI * 2)))
  const obstacles = [...kept, ...sheltering]
  const placing: Placing = { map, gates: planned, kinds, rooms, obstacles, random }
  const { isRoad, stoneSpacing } = rulesOfRealm(map.realm)
  if (isRoad) lineTheRoad(placing)
  scatterStones(placing, stoneSpacing)
  const twisted = { ...map, kinds, heights, rooms, obstacles }
  gates.set(twisted, planned)
  return twisted
}
