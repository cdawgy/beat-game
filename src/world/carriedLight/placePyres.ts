import { kindAt, roomAt } from '../mapOf'
import { distanceBetween, type Point } from '../maths'
import { cellOf, type RealmMap } from '../realmMap'
import { reachableFrom } from '../routes'
import { createRandom, type Random } from '../seededRandom'
import type { Pyre } from './state'

const roadPyres = 9
const arenaPyres = 4
const candidatesPerPyre = 30
const attempts = 4000
const spaceFrom = { edge: 16, start: 18, landmark: 24, corridor: 12, obstacle: 4, secret: 30, other: 26 }
const roomWanted = 3.5
const leastWalkingRoom = 1.2
const arenaShare = 0.62

const coldPyre = (kind: Pyre['kind'], position: Point, landmark = -1): Pyre => ({ kind, position: { ...position }, landmark, charge: 0, isLit: false })

const openSpots = (map: RealmMap, random: Random, secret: Point | undefined): Point[] => {
  const reachable = reachableFrom(map.rooms, map.start, leastWalkingRoom)
  const isOpen = (point: Point) =>
    ['ground', 'hill'].includes(kindAt(map, point)) &&
    roomAt(map, point) > roomWanted &&
    reachable[cellOf(map, point.z) * map.cellsAcross + cellOf(map, point.x)] === 1 &&
    point.z > map.corridorEntrance.z + spaceFrom.corridor &&
    distanceBetween(point, map.start) > spaceFrom.start &&
    (!secret || distanceBetween(point, secret) > spaceFrom.secret) &&
    map.landmarks.every(({ position }) => distanceBetween(position, point) > spaceFrom.landmark) &&
    map.obstacles.every(({ position, radius }) => distanceBetween(position, point) > radius + spaceFrom.obstacle)
  const spots: Point[] = []
  for (let attempt = 0; attempt < attempts && spots.length < roadPyres * candidatesPerPyre; attempt++) {
    const angle = random() * Math.PI * 2
    const distance = Math.sqrt(random()) * (map.radius - spaceFrom.edge)
    const point = { x: Math.sin(angle) * distance, z: Math.cos(angle) * distance }
    if (isOpen(point)) spots.push(point)
  }
  return spots
}

const spreadOut = (spots: Point[]) => {
  const chosen: Point[] = []
  const gapOf = (point: Point) => chosen.reduce((least, other) => Math.min(least, distanceBetween(point, other)), Infinity)
  for (let pyre = 0; pyre < roadPyres; pyre++) {
    const offered = spots.slice(pyre * candidatesPerPyre, (pyre + 1) * candidatesPerPyre)
    if (!offered.length) break
    const widest = offered.reduce((best, point) => (gapOf(point) > gapOf(best) ? point : best))
    const spaced = gapOf(widest) >= spaceFrom.other ? widest : spots.find((point) => gapOf(point) >= spaceFrom.other)
    if (spaced) chosen.push(spaced)
  }
  return chosen
}

const roundTheArena = (map: RealmMap): Point[] => {
  const { position, radius } = map.arena
  return Array.from({ length: arenaPyres }, (_, index) => {
    const angle = ((index + 0.5) / arenaPyres) * Math.PI * 2
    const at = (reach: number) => ({ x: position.x + Math.sin(angle) * reach, z: position.z + Math.cos(angle) * reach })
    let reach = radius * arenaShare
    while (reach > 6 && roomAt(map, at(reach)) < roomWanted) reach -= 1
    return at(reach)
  })
}

export const placePyres = (map: RealmMap, secret?: Point): Pyre[] => {
  const random = createRandom(`${map.seed}:${map.realmIndex}:pyres`)
  return [
    ...spreadOut(openSpots(map, random, secret)).map((position) => coldPyre('road', position)),
    ...(map.realm.quest.kind === 'twist' ? map.landmarks.map(({ position }, index) => coldPyre('great', position, index)) : []),
    ...roundTheArena(map).map((position) => ({ ...coldPyre('arena', position), isLit: true, charge: 1 })),
  ]
}
