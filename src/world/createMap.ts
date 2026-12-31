import { planClimb } from './climb/climbMap'
import { distancesTo } from './distanceField'
import { createNoise } from './gradientNoise'
import { placeLandmarks, placeShrines } from './landmarkPlacing'
import { corridorWidth, drawFrame, grid, mapRadius, mouthClearing, startClearing } from './mapFrame'
import { placeObstacles } from './obstaclePlacing'
import { centreOfCell, kindCodes, type Landmark, type RealmMap } from './realmMap'
import type { Realm } from './realms/realm'
import { areAllReachable, carveRoutes } from './routes'
import { createRandom } from './seededRandom'
import { clearDisc, paintTerrain, visitDisc } from './terrainPainting'
import { recipeOf } from './terrainRecipes'
import { closeNarrowGaps, measureRooms, raiseLand, rimWithShallows } from './terrainShaping'

const leastOpening = 6
const shrineClearing = 5
const landmarkMargin = 2

const floodWestHalf = (kinds: Uint8Array, { position, radius }: Landmark) =>
  visitDisc(position, radius, (cell) => {
    const isLand = kinds[cell] === kindCodes.ground || kinds[cell] === kindCodes.hill
    if (isLand && centreOfCell(grid, cell % grid.cellsAcross) < position.x) kinds[cell] = kindCodes.shallowWater
  })

export const attemptMap = (seed: string, realm: Realm, realmIndex: number, attempt: number): RealmMap | null => {
  const random = createRandom(`${seed}:${realmIndex}:${attempt}`)
  const frame = drawFrame(random)
  const recipe = recipeOf(realm.terrain, random)
  const { kinds, rises } = paintTerrain(recipe, frame, createNoise(random))
  clearDisc(kinds, frame.start, startClearing, false)
  clearDisc(kinds, frame.mouth, mouthClearing, false)

  const landmarks = placeLandmarks(realm.quest, kinds, frame, random)
  if (!landmarks) return null
  landmarks.forEach(({ position, radius }) => clearDisc(kinds, position, radius + landmarkMargin, false))
  const toEdge = distancesTo(grid.cellsAcross, grid.cellSize, (cell) => kinds[cell] === kindCodes.mountain || kinds[cell] === kindCodes.deepWater)
  const shrines = placeShrines(kinds, toEdge, rises, frame, landmarks, random)
  shrines.forEach((shrine) => clearDisc(kinds, shrine, shrineClearing, false))

  const places = landmarks.map(({ position }) => position)
  carveRoutes(kinds, frame.start, [...places, ...shrines, frame.mouth], mapRadius - 12)
  places.forEach((place, index) => carveRoutes(kinds, place, [...places.slice(index + 1), frame.mouth], mapRadius - 12))
  closeNarrowGaps(kinds)
  rimWithShallows(kinds)
  if (realm.quest.floodsHalf) landmarks.forEach((landmark) => floodWestHalf(kinds, landmark))
  const rooms = measureRooms(kinds)
  if (!areAllReachable(rooms, frame.start, [...places, ...shrines, frame.mouth, frame.arenaEntrance], leastOpening / 2)) return null

  const heights = raiseLand(kinds, rises, recipe, frame, landmarks)
  const obstacles = placeObstacles(recipe.obstacles, kinds, rooms, frame, landmarks, shrines, random)
  const { start, corridorEntrance, arena, arenaEntrance, exit } = frame
  return { realm, realmIndex, seed, radius: mapRadius, ...grid, kinds, heights, rooms, start, landmarks, shrines, obstacles, corridorEntrance, corridorWidth, arena, arenaEntrance, exit }
}

export const createMap = (seed: string, realm: Realm, realmIndex: number): RealmMap => {
  if (realm.quest.kind === 'climbTheStair') return planClimb(seed, realm, realmIndex)
  let map: RealmMap | null = null
  for (let attempt = 0; !map; attempt++) map = attemptMap(seed, realm, realmIndex, attempt)
  return map
}
