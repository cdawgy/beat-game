import { roomAt } from '../../mapOf'
import { distanceBetween, type Point } from '../../maths'
import type { RealmMap } from '../../realmMap'
import { reachableFrom, cellUnder } from '../../routes'
import { hallSize } from './hedgePlans'
import { bodyRoom } from './walls'

const crownReach = 21
const rim = 12
const crossingStep = 2
const crossingDepth = 3

type Hall = { column: number; row: number }

const hallOf = ({ x, z }: Point): Hall => ({ column: Math.floor(x / hallSize), row: Math.floor(z / hallSize) })
const centreOfHall = ({ column, row }: Hall): Point => ({ x: (column + 0.5) * hallSize, z: (row + 0.5) * hallSize })
const keyOf = ({ column, row }: Hall) => `${column},${row}`
const beside = ({ column, row }: Hall): Hall[] => [{ column: column + 1, row }, { column: column - 1, row }, { column, row: row + 1 }, { column, row: row - 1 }]

export const isInsideHall = (centre: Point, { x, z }: Point) => Math.abs(x - centre.x) <= crownReach && Math.abs(z - centre.z) <= crownReach

const canCross = (map: RealmMap, from: Hall, to: Hall) => {
  const a = centreOfHall(from)
  const b = centreOfHall(to)
  const isEastWest = from.row === to.row
  for (let along = -hallSize / 2 + 1; along < hallSize / 2; along += crossingStep) {
    const isOpen = [-crossingDepth, 0, crossingDepth].every((depth) => {
      const point = isEastWest ? { x: (a.x + b.x) / 2 + depth, z: a.z + along } : { x: a.x + along, z: (a.z + b.z) / 2 + depth }
      return roomAt(map, point) >= bodyRoom
    })
    if (isOpen) return true
  }
  return false
}

const openings = (map: RealmMap) => {
  const isReached = reachableFrom(map.rooms, map.start, bodyRoom)
  return (hall: Hall) => {
    const centre = centreOfHall(hall)
    return Math.hypot(centre.x, centre.z) < map.radius - rim && centre.z > map.corridorEntrance.z + rim && roomAt(map, centre) >= 1 && isReached[cellUnder(centre)] === 1
  }
}

const hallsAt = (map: RealmMap, from: Hall, steps: number) => {
  const seen = new Set([keyOf(from)])
  let edge = [from]
  for (let step = 0; step < steps; step++) {
    edge = edge.flatMap((hall) => beside(hall).filter((next) => !seen.has(keyOf(next)) && canCross(map, hall, next) && seen.add(keyOf(next))))
  }
  return edge
}

const oneOf = <Item>(items: Item[]) => items[Math.floor(Math.random() * items.length)]

const nearestOtherHall = (map: RealmMap, player: Point) => {
  const isOpen = openings(map)
  const own = keyOf(hallOf(player))
  const around = [-3, -2, -1, 0, 1, 2].flatMap((column) => [-3, -2, -1, 0, 1, 2].map((row) => ({ column: column + hallOf(player).column, row: row + hallOf(player).row })))
  return around.filter((hall) => keyOf(hall) !== own && isOpen(hall)).map(centreOfHall).sort((a, b) => distanceBetween(a, player) - distanceBetween(b, player))[0] ?? null
}

export const chooseLanternHall = (map: RealmMap, player: Point, hallsAway: number): Point | null => {
  const halls = hallsAt(map, hallOf(player), hallsAway).filter(openings(map))
  return halls.length ? centreOfHall(oneOf(halls)) : nearestOtherHall(map, player)
}

export const moveLanternNextDoor = (map: RealmMap, lantern: Point, player: Point): Point => {
  const from = hallOf(lantern)
  const isOpen = openings(map)
  const next = beside(from).filter((hall) => keyOf(hall) !== keyOf(hallOf(player)) && isOpen(hall) && canCross(map, from, hall))
  return next.length ? centreOfHall(oneOf(next)) : lantern
}
