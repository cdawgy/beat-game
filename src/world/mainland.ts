import type { Point } from './maths'
import { cellOf, centreOfCell, type RealmMap } from './realmMap'
import { reachableFrom } from './routes'

const leastRoom = 1.2
const mostRings = 60

const mainlands = new WeakMap<RealmMap, Uint8Array>()

const mainlandOf = (map: RealmMap) => {
  const known = mainlands.get(map)
  if (known) return known
  const mainland = reachableFrom(map.rooms, map.start, leastRoom)
  mainlands.set(map, mainland)
  return mainland
}

export const nearestMainland = (map: RealmMap, point: Point): Point => {
  const mainland = mainlandOf(map)
  const column = cellOf(map, point.x)
  const row = cellOf(map, point.z)
  let nearest: Point | undefined
  let shortest = Infinity
  for (let ring = 0; ring <= mostRings && ring - 1 <= shortest; ring++) {
    for (let down = -ring; down <= ring; down++) {
      for (let across = -ring; across <= ring; across += Math.abs(down) === ring || !ring ? 1 : ring * 2) {
        const distance = Math.hypot(across, down)
        if (distance >= shortest || !mainland[(row + down) * map.cellsAcross + column + across]) continue
        shortest = distance
        nearest = { x: centreOfCell(map, column + across), z: centreOfCell(map, row + down) }
      }
    }
  }
  return shortest === 0 ? point : (nearest ?? point)
}
