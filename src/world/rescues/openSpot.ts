import type { HiddenCell } from '../hiddenCell'
import { heightAt, kindAt, roomAt } from '../mapOf'
import { distanceBetween, type Point } from '../maths'
import { cellOf, type RealmMap } from '../realmMap'
import { reachableFrom } from '../routes'
import { createRandom, type Random } from '../seededRandom'
import { onward } from '../strikeShapes'

type Wish = (map: RealmMap, spot: Point) => boolean
type Spread = { least: number; most: number; apart: number }

const cellRadius = 5.2
const frontDistance = 3.4
const spotsTried = 900
const spotsTriedAround = 500
const leastWalkingRoom = 1.2
const roomAroundCaptive = 6
const roomForSmallThing = 2.2
const edgeMargin = 10
const steepest = 0.8
const nearbyQuest = { fromLandmark: 48, fromStart: 95 }
const spaceFrom = { start: 34, obstacle: 5.5, landmark: 11, shrine: 13, corridorAcross: 20, corridorAhead: 26, smallThing: 1.6 }

const isDryLand = (map: RealmMap, point: Point) => ['ground', 'hill'].includes(kindAt(map, point))

const isClearOfObstacles = ({ obstacles }: RealmMap, point: Point, space: number) =>
  obstacles.every(({ position, radius }) => distanceBetween(position, point) > radius + space)

const isAwayFromCorridor = ({ corridorEntrance }: RealmMap, { x, z }: Point) =>
  z > corridorEntrance.z + spaceFrom.corridorAhead || (z > corridorEntrance.z + 8 && Math.abs(x - corridorEntrance.x) > spaceFrom.corridorAcross)

const isLevel = (map: RealmMap, spot: Point) => {
  const heights = [0, 1, 2, 3].map((quarter) => heightAt(map, onward(spot, (quarter * Math.PI) / 2, cellRadius / 2)))
  return Math.max(...heights) - Math.min(...heights) < steepest
}

const isOnTheWay = ({ landmarks, start }: RealmMap, spot: Point) =>
  landmarks.length ? landmarks.some(({ position }) => distanceBetween(position, spot) < nearbyQuest.fromLandmark) : distanceBetween(start, spot) < nearbyQuest.fromStart

const wishes: Wish[] = [
  isAwayFromCorridor,
  (map, spot) => roomAt(map, spot) >= roomAroundCaptive,
  (map, spot) => map.landmarks.every(({ position, radius }) => distanceBetween(position, spot) > radius + spaceFrom.landmark),
  (map, spot) => map.shrines.every((shrine) => distanceBetween(shrine, spot) > spaceFrom.shrine),
  (map, spot) => isClearOfObstacles(map, spot, spaceFrom.obstacle),
  (map, spot) => distanceBetween(map.start, spot) > spaceFrom.start,
  isOnTheWay,
  isLevel,
]

const wishesGranted = (map: RealmMap, spot: Point) => wishes.reduce((total, isGranted) => total * 2 + (isGranted(map, spot) ? 1 : 0), 0)

const reachCheck = (map: RealmMap) => {
  const reachable = reachableFrom(map.rooms, map.start, leastWalkingRoom)
  return ({ x, z }: Point) => reachable[cellOf(map, z) * map.cellsAcross + cellOf(map, x)] === 1
}

const drawWithin = (random: Random, centre: Point, least: number, most: number) =>
  onward(centre, random() * Math.PI * 2, Math.sqrt(least ** 2 + random() * (most ** 2 - least ** 2)))

const middle: Point = { x: 0, z: 0 }

export const cellInTheOpen = (map: RealmMap): HiddenCell => {
  const random = createRandom(`${map.seed}:${map.realmIndex}:captive`)
  const isReachable = reachCheck(map)
  const spots = Array.from({ length: spotsTried }, () => drawWithin(random, middle, 0, map.radius - edgeMargin)).filter((spot) => isReachable(spot) && isDryLand(map, spot))
  const ranked = spots.map((spot) => ({ spot, granted: wishesGranted(map, spot) }))
  const best = Math.max(...ranked.map(({ granted }) => granted))
  const centre = ranked.find(({ granted }) => granted === best)?.spot ?? map.start
  return { place: 'openGround', wall: { x: centre.x, z: centre.z + frontDistance }, facing: { x: 0, z: 1 }, centre, radius: cellRadius, opened: map }
}

export const spotsAround = (map: RealmMap, centre: Point, count: number, { least, most, apart }: Spread, purpose: string): Point[] => {
  const random = createRandom(`${map.seed}:${map.realmIndex}:${purpose}`)
  const isReachable = reachCheck(map)
  const offered = Array.from({ length: spotsTriedAround }, () => drawWithin(random, centre, least, most)).filter((spot) => isReachable(spot) && roomAt(map, spot) > roomForSmallThing && spot.z > map.corridorEntrance.z + 4)
  const tidy = offered.filter((spot) => isDryLand(map, spot) && isClearOfObstacles(map, spot, spaceFrom.smallThing))
  const chosen: Point[] = []
  const gapOf = (spot: Point) => Math.min(apart, ...chosen.map((other) => distanceBetween(other, spot)))
  for (const spots of [tidy, offered]) {
    while (chosen.length < count && spots.length) {
      const widest = spots.reduce((best, spot) => (gapOf(spot) > gapOf(best) ? spot : best))
      if (gapOf(widest) < apart / 3) break
      chosen.push(widest)
    }
  }
  while (chosen.length < count) chosen.push(onward(centre, (chosen.length / count) * Math.PI * 2, least))
  return chosen
}
