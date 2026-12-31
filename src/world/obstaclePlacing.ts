import { grid, mapRadius, type MapFrame } from './mapFrame'
import { distanceBetween, type Point } from './maths'
import { cellOf, kindCodes, type Landmark, type MapObstacle } from './realmMap'
import type { Random } from './seededRandom'

const spacing = 8.5
const passingRoom = 2.6
const attemptsPerObstacle = 6
const wholeMap = { centre: { x: 0, z: 0 }, reach: mapRadius }

export const placeObstacles = (count: number, kinds: Uint8Array, rooms: Float32Array, frame: Pick<MapFrame, 'start' | 'mouth' | 'corridorEntrance'>, landmarks: Landmark[], shrines: Point[], random: Random, { centre, reach } = wholeMap): MapObstacle[] => {
  const obstacles: MapObstacle[] = []
  const isKeptClear = (point: Point) =>
    distanceBetween(point, frame.start) < 14 ||
    distanceBetween(point, frame.mouth) < 17 ||
    landmarks.some(({ position, radius }) => distanceBetween(point, position) < radius + 3) ||
    shrines.some((shrine) => distanceBetween(point, shrine) < 7)

  for (let attempt = 0; attempt < count * attemptsPerObstacle && obstacles.length < count; attempt++) {
    const position = { x: centre.x + (random() * 2 - 1) * reach, z: centre.z + (random() * 2 - 1) * reach }
    const isLarge = random() < 0.3
    const radius = isLarge ? 1.7 : 0.8
    const turn = random() * Math.PI * 2
    const cell = cellOf(grid, position.z) * grid.cellsAcross + cellOf(grid, position.x)
    if (kinds[cell] !== kindCodes.ground && kinds[cell] !== kindCodes.hill) continue
    if (rooms[cell] < radius + passingRoom || position.z < frame.corridorEntrance.z + 4 || isKeptClear(position)) continue
    if (obstacles.some((other) => distanceBetween(other.position, position) < spacing)) continue
    obstacles.push({ position, radius, isLarge, turn })
  }
  return obstacles
}
