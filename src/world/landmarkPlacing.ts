import { grid, mapRadius, type MapFrame } from './mapFrame'
import { distanceBetween, type Point } from './maths'
import type { QuestKind } from './quest'
import type { Realm } from './realms/realm'
import { cellOf, kindCodes, type Landmark } from './realmMap'
import type { Random } from './seededRandom'

export const landmarkSpacing = 70

const landmarkRadius: Record<QuestKind, number> = { thinTheHorde: 0, lightTheBeacons: 10, huntTheWardens: 14, guideTheWisp: 6, soundTheWarDrums: 12, climbTheStair: 0, twist: 10 }
const landmarksPerRealm = 3
const shrinesPerRealm = 3
const furthestFromMiddle = 112
const spaceBeforeCorridor = 48
const shrineCandidates = 260
const snugRoom = { least: 1, most: 6 }

const scatterPoint = (random: Random, reach: number): Point => {
  const angle = random() * Math.PI * 2
  const distance = Math.sqrt(random()) * reach
  return { x: Math.sin(angle) * distance, z: Math.cos(angle) * distance }
}

const kindUnder = (kinds: Uint8Array, point: Point) => kinds[cellOf(grid, point.z) * grid.cellsAcross + cellOf(grid, point.x)]

const isBlocked = (kind: number) => kind === kindCodes.deepWater || kind === kindCodes.mountain

const nearest = (point: Point, others: Point[]) => others.reduce((least, other) => Math.min(least, distanceBetween(point, other)), Infinity)

const tryLandmarks = (count: number, kinds: Uint8Array, frame: MapFrame, random: Random) => {
  const chosen: Point[] = []
  for (let attempt = 0; attempt < 60 && chosen.length < count; attempt++) {
    const point = scatterPoint(random, furthestFromMiddle)
    if (nearest(point, [frame.start, ...chosen]) < landmarkSpacing || distanceBetween(point, frame.mouth) < spaceBeforeCorridor) continue
    if (attempt < 40 && isBlocked(kindUnder(kinds, point))) continue
    chosen.push(point)
  }
  return chosen
}

export const placeLandmarks = (quest: Realm['quest'], kinds: Uint8Array, frame: MapFrame, random: Random): Landmark[] | null => {
  const isOfTwist = quest.kind === 'twist'
  const count = isOfTwist ? (quest.landmarkCount ?? 0) : landmarksPerRealm
  const radius = (isOfTwist && quest.landmarkRadius) || landmarkRadius[quest.kind]
  if (!radius || !count) return []
  for (let attempt = 0; attempt < 40; attempt++) {
    const chosen = tryLandmarks(count, kinds, frame, random)
    if (chosen.length < count) continue
    const fromStart = (point: Point) => distanceBetween(point, frame.start) - distanceBetween(point, frame.mouth)
    return chosen.sort((a, b) => fromStart(a) - fromStart(b)).map((position) => ({ position, radius }))
  }
  return null
}

export const placeShrines = (kinds: Uint8Array, distanceToEdge: Float32Array, rises: Float32Array, frame: MapFrame, landmarks: Landmark[], random: Random): Point[] => {
  const shrines: Point[] = []
  const candidates = Array.from({ length: shrineCandidates }, () => scatterPoint(random, mapRadius - 22)).filter((point) => !isBlocked(kindUnder(kinds, point)))
  const appeal = (point: Point) => {
    const cell = cellOf(grid, point.z) * grid.cellsAcross + cellOf(grid, point.x)
    const isSnug = distanceToEdge[cell] > snugRoom.least && distanceToEdge[cell] < snugRoom.most
    const spacing = Math.min(1, nearest(point, shrines) / 85) * 3
    const seclusion = Math.min(1, nearest(point, [...landmarks.map(({ position }) => position), frame.start, frame.mouth]) / 45) * 3
    return spacing + seclusion + (isSnug ? 1.2 : 0) + Math.max(0, rises[cell] - 0.7) * 2
  }
  while (shrines.length < shrinesPerRealm) shrines.push(candidates.reduce((best, point) => (appeal(point) > appeal(best) ? point : best)))
  return shrines
}
