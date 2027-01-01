import { grid, mapRadius } from './mapFrame'
import { heightAt, kindAt, roomAt } from './mapOf'
import { distanceBetween, type Point } from './maths'
import { cellOf, kindCodes, type RealmMap } from './realmMap'
import { cellInTheOpen } from './rescues/openSpot'
import { reachableFrom } from './routes'
import { createRandom, type Random } from './seededRandom'
import { visitDisc } from './terrainPainting'
import { measureRooms } from './terrainShaping'
import { wayOut } from './walking'

export type HiddenCell = { place: 'behindWall' | 'underSlab' | 'openGround'; wall: Point; facing: Point; centre: Point; radius: number; opened: RealmMap }

type RimSpot = { stand: Point; wall: Point; centre: Point; facing: Point; degreesFromNorth: number }

const cellRadius = 5.2
const wallThickness = 2.4
const passageHalfWidth = 2.7
const standingRoom = 1.6
const leastWalkingRoom = 1.2
const solidRock = 1.6
const degreesBetweenSpots = 2
const marchStep = 0.4
const furthestIn = 40
const hiddenBand = { least: 35, most: 95 }
const openSpace = { ahead: 3.5, room: 3 }
const spaceAround = { obstacle: 5.5, shrine: 12, landmark: 8, corridor: 24 }

const along = ({ x, z }: Point, heading: Point, distance: number): Point => ({ x: x + heading.x * distance, z: z + heading.z * distance })

const rimSpotAt = (map: RealmMap, degrees: number): RimSpot | null => {
  const angle = (degrees / 180) * Math.PI
  const outward = { x: Math.sin(angle), z: -Math.cos(angle) }
  for (let distance = mapRadius + marchStep; distance > mapRadius - furthestIn; distance -= marchStep) {
    const stand = { x: outward.x * distance, z: outward.z * distance }
    if (roomAt(map, stand) < standingRoom) continue
    const facing = wayOut(map, stand)
    if (!facing) return null
    const wall = along(stand, facing, -standingRoom)
    return { stand, wall, facing, centre: along(wall, facing, -(wallThickness + cellRadius)), degreesFromNorth: Math.abs(degrees) }
  }
  return null
}

const isWalledIn = (map: RealmMap, { centre }: RimSpot) => {
  let isSolid = true
  visitDisc(centre, cellRadius + solidRock, (cell) => (isSolid &&= map.kinds[cell] === kindCodes.mountain))
  return isSolid
}

const hasOpenSpace = (map: RealmMap, { stand, facing }: RimSpot) => {
  const ahead = along(stand, facing, openSpace.ahead)
  return [stand, ahead].every((point) => ['ground', 'hill'].includes(kindAt(map, point))) && roomAt(map, ahead) >= openSpace.room
}

const isUncluttered = (map: RealmMap, { stand }: RimSpot) =>
  Math.abs(stand.x - map.corridorEntrance.x) > spaceAround.corridor &&
  map.obstacles.every(({ position }) => distanceBetween(position, stand) > spaceAround.obstacle) &&
  map.shrines.every((shrine) => distanceBetween(shrine, stand) > spaceAround.shrine) &&
  map.landmarks.every(({ position, radius }) => distanceBetween(position, stand) > radius + spaceAround.landmark)

const wishes: ((map: RealmMap, spot: RimSpot) => boolean)[] = [
  isWalledIn,
  (_, { facing }) => facing.z > 0.2,
  (_, { degreesFromNorth }) => degreesFromNorth >= hiddenBand.least && degreesFromNorth <= hiddenBand.most,
  hasOpenSpace,
  (_, { facing }) => facing.z > 0.6,
  isUncluttered,
]

const wishesGranted = (map: RealmMap, spot: RimSpot) => wishes.reduce((total, isGranted) => total * 2 + (isGranted(map, spot) ? 1 : 0), 0)

const everyRimSpot = (map: RealmMap, random: Random) => {
  const reachable = reachableFrom(map.rooms, map.start, leastWalkingRoom)
  const isReachable = ({ stand }: RimSpot) => reachable[cellOf(map, stand.z) * map.cellsAcross + cellOf(map, stand.x)] === 1
  const shift = random() * degreesBetweenSpots
  const spots: RimSpot[] = []
  for (let degrees = -180; degrees < 180; degrees += degreesBetweenSpots) {
    const spot = rimSpotAt(map, degrees + shift)
    if (spot && isReachable(spot)) spots.push(spot)
  }
  return spots
}

const chooseSpot = (map: RealmMap): RimSpot => {
  const random = createRandom(`${map.seed}:${map.realmIndex}:cell`)
  const ranked = everyRimSpot(map, random).map((spot) => ({ spot, granted: wishesGranted(map, spot) }))
  const best = Math.max(...ranked.map(({ granted }) => granted))
  const finest = ranked.filter(({ granted }) => granted === best)
  return finest[Math.floor(random() * finest.length)].spot
}

const openUp = (map: RealmMap, { stand, facing, centre }: RimSpot): RealmMap => {
  const kinds = map.kinds.slice()
  const heights = map.heights.slice()
  const level = heightAt(map, stand)
  const clear = (cell: number) => {
    if (kinds[cell] !== kindCodes.mountain) return
    kinds[cell] = kindCodes.ground
    heights[cell] = level
  }
  const depth = distanceBetween(stand, centre)
  for (let step = 0; step <= depth; step += grid.cellSize / 2) visitDisc(along(stand, facing, -step), passageHalfWidth, clear)
  visitDisc(centre, cellRadius, clear)
  return { ...map, kinds, heights, rooms: measureRooms(kinds) }
}

const cellBehindWall = (map: RealmMap): HiddenCell => {
  const spot = chooseSpot(map)
  return { place: 'behindWall', wall: spot.wall, facing: spot.facing, centre: spot.centre, radius: cellRadius, opened: openUp(map, spot) }
}

const cellUnderSlab = (map: RealmMap): HiddenCell => {
  const { centre, radius } = map.climb!.slab!
  return { place: 'underSlab', wall: centre, facing: { x: 0, z: 1 }, centre, radius, opened: map }
}

const makeCell: Record<HiddenCell['place'], (map: RealmMap) => HiddenCell> = { behindWall: cellBehindWall, underSlab: cellUnderSlab, openGround: cellInTheOpen }

const known = new WeakMap<RealmMap, HiddenCell>()

export const hiddenCellOf = (map: RealmMap, place: HiddenCell['place']): HiddenCell => {
  const found = known.get(map)
  if (found) return found
  const cell = makeCell[place](map)
  known.set(map, cell)
  return cell
}
