import { roomAt } from '../../mapOf'
import { distanceBetween, type Point } from '../../maths'
import type { RealmMap } from '../../realmMap'
import { reachableFrom, cellUnder } from '../../routes'
import { hallSize } from './hedgePlans'
import { bodyRoom, canWalkHome, isAmongTrees } from './walls'

const mostBlockedShare = 0.15
const rim = 12
const crossingStep = 2
const crossingDepth = 3

type Hall = { column: number; row: number }

const hallOf = ({ x, z }: Point): Hall => ({ column: Math.floor(x / hallSize), row: Math.floor(z / hallSize) })
const centreOfHall = ({ column, row }: Hall): Point => ({ x: (column + 0.5) * hallSize, z: (row + 0.5) * hallSize })
const keyOf = ({ column, row }: Hall) => `${column},${row}`
const beside = ({ column, row }: Hall): Hall[] => [{ column: column + 1, row }, { column: column - 1, row }, { column, row: row + 1 }, { column, row: row - 1 }]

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

const nextDoor = (map: RealmMap, hall: Hall, seen: Set<string>) => beside(hall).filter((next) => !seen.has(keyOf(next)) && canCross(map, hall, next) && seen.add(keyOf(next)))

const oneOf = <Item>(items: Item[]) => items[Math.floor(Math.random() * items.length)]

const nearestOtherHall = (map: RealmMap, player: Point) => {
  const isOpen = openings(map)
  const own = keyOf(hallOf(player))
  const around = [-3, -2, -1, 0, 1, 2].flatMap((column) => [-3, -2, -1, 0, 1, 2].map((row) => ({ column: column + hallOf(player).column, row: row + hallOf(player).row })))
  return around.filter((hall) => keyOf(hall) !== own && isOpen(hall)).map(centreOfHall).sort((a, b) => distanceBetween(a, player) - distanceBetween(b, player))[0] ?? null
}

export const isOpenAt = (map: RealmMap, point: Point) => roomAt(map, point) >= bodyRoom && canWalkHome(map, point) && !isAmongTrees(map, point)

const blockedAround = (map: RealmMap, centre: Point, spots: Point[]) => spots.filter(({ x, z }) => !isOpenAt(map, { x: centre.x + x, z: centre.z + z })).length

export const chooseHall = (map: RealmMap, player: Point, spotsNeeded: Point[]): Point => {
  const own = hallOf(player)
  const seen = new Set([keyOf(own)])
  const isOpen = openings(map)
  const near = nextDoor(map, own, seen)
  const further = near.flatMap((hall) => nextDoor(map, hall, seen))
  const halls = [near, further].flatMap((ring, steps) => ring.filter(isOpen).map((hall) => {
    const centre = centreOfHall(hall)
    return { centre, cost: blockedAround(map, centre, spotsNeeded) + steps * spotsNeeded.length * mostBlockedShare }
  }))
  if (!halls.length) return nearestOtherHall(map, player) ?? { ...map.start }
  const least = Math.min(...halls.map(({ cost }) => cost))
  return oneOf(halls.filter(({ cost }) => cost === least)).centre
}
