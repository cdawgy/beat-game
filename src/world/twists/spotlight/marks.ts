import { costToGoal } from '../../flowField'
import { kindAt, mapOf, roomAt } from '../../mapOf'
import { clamp, distanceBetween, type Point } from '../../maths'
import { pursuitField } from '../../pursuit'
import type { RealmMap } from '../../realmMap'
import type { Battle } from '../../state'
import { bearing, onward } from '../../strikeShapes'
import { keepOnLand } from '../../walking'
import { rulesOfBoss, rulesOfRealm, type Rules } from './rules'
import { placeAt, type Lane, type Place } from './state'

const markRoom = 4
const laneRoom = 1.5
const laneStride = 1.5
const longestLane = 26
const widestCrossing = 12
const headings = 8
const tries = 80
const lostDistance = 45
const hop = { least: 18, most: 30 }
const nearHero = { least: 6, most: 24 }
const firstHop = { least: 8, most: 18 }
const longestDetour = 2.2
const spaceBeforeCorridor = 8
const spaceBeforeEntrance = 3
const strollLook = 5
const strollRoom = 2.5

const isOverOpenAir = (map: RealmMap, point: Point) => kindAt(map, point) !== 'mountain' && Math.hypot(point.x, point.z) < map.radius - 8

const openLength = (map: RealmMap, from: Point, heading: number, overWater: boolean) => {
  let length = 0
  for (let ahead = laneStride; ahead <= longestLane && ahead - length <= widestCrossing; ahead += laneStride) {
    const point = onward(from, heading, ahead)
    if (overWater ? !isOverOpenAir(map, point) : roomAt(map, point) < laneRoom) break
    if (roomAt(map, point) >= laneRoom) length = ahead
  }
  return length
}

const laneAlong = (map: RealmMap, mark: Point, heading: number, overWater: boolean): Lane => ({
  ahead: openLength(map, mark, heading, overWater), behind: openLength(map, mark, heading + Math.PI, overWater),
})

export const streetPlace = (map: RealmMap, mark: Point, { overWater, lamps }: Rules): Place => {
  const streets = Array.from({ length: headings }, (_, turn) => {
    const heading = (turn / headings) * Math.PI
    return { heading, lane: laneAlong(map, mark, heading, Boolean(overWater)) }
  })
  const { heading, lane } = streets.reduce((best, street) => (street.lane.ahead + street.lane.behind > best.lane.ahead + best.lane.behind ? street : best))
  const crossing = (offset: number) => laneAlong(map, onward(mark, heading, clamp(offset, -lane.behind, lane.ahead)), heading + Math.PI / 2, Boolean(overWater))
  const beside = lamps(false).filter(({ axis, offset }) => axis === 'across' && offset)
  const sides = Object.fromEntries(beside.map(({ offset }) => [offset, crossing(offset)]))
  return { ...placeAt(mark, heading, lane, crossing(0)), sides }
}

const around = (centre: Point, { least, most }: { least: number; most: number }) =>
  Array.from({ length: tries }, () => onward(centre, Math.random() * Math.PI * 2, least + Math.random() * (most - least)))

const isInTown = (map: RealmMap, point: Point) => point.z > map.corridorEntrance.z + spaceBeforeCorridor && Math.hypot(point.x, point.z) < map.radius - 10

const nearestTo = (points: Point[], to: Point) => points.reduce((best, point) => (distanceBetween(point, to) < distanceBetween(best, to) ? point : best))

export const firstPlace = (battle: Battle, map: RealmMap) => {
  const found = around(map.start, firstHop).filter((point) => roomAt(map, point) >= markRoom && isInTown(map, point))
  const mark = found.length ? nearestTo(found, map.corridorEntrance) : map.start
  return streetPlace(map, mark, rulesOfRealm(battle))
}

export const nextPlace = (battle: Battle, present: Point, hero: Point): Place => {
  const map = mapOf(battle)
  const field = pursuitField(battle, hero)
  const isReachable = (point: Point) => isInTown(map, point) && costToGoal(field, point) <= distanceBetween(point, hero) * longestDetour + 8
  const isLost = distanceBetween(present, hero) > lostDistance
  const usual = isLost ? [] : around(present, hop).filter((point) => roomAt(map, point) >= markRoom && isReachable(point))
  const spare = usual.length ? usual : around(hero, nearHero).filter((point) => roomAt(map, point) >= markRoom && isReachable(point))
  const last = { ...hero }
  keepOnLand(map, last, markRoom / 2)
  return streetPlace(map, spare.length ? nearestTo(spare, hero) : last, rulesOfRealm(battle))
}

export const arenaPlace = (battle: Battle, boss?: Point): Place => {
  const { arena, arenaEntrance } = mapOf(battle)
  const { markAway, markFromBoss, reach, hasFalseLight, fleesBoss } = rulesOfBoss(battle)
  const awayFromBoss = () => onward(arena.position, (boss ? bearing(boss, arena.position) : Math.random() * Math.PI * 2) + (Math.random() - 0.5) * 0.8, markAway)
  const mark = boss && !fleesBoss ? onward(boss, bearing(boss, arena.position), markFromBoss) : awayFromBoss()
  mark.z = Math.min(mark.z, arenaEntrance.z - spaceBeforeEntrance)
  const heading = bearing(mark, arena.position)
  const lane = { ahead: reach, behind: fleesBoss ? reach : markAway / 2 }
  const side = hasFalseLight ? 12 : 0
  return placeAt(mark, heading, lane, { ahead: side, behind: side })
}

export const strollOn = (map: RealmMap, place: Place, distance: number) => {
  const { mark } = place
  const isClear = (heading: number) => [laneStride, strollLook].every((ahead) => roomAt(map, onward(mark, heading, ahead)) >= strollRoom) && isInTown(map, onward(mark, heading, strollLook))
  if (!isClear(place.heading)) {
    const turns = [0.4, 0.8, 1.2, 1.6, 2, 2.4, 2.8].flatMap((turn) => (Math.random() < 0.5 ? [turn, -turn] : [-turn, turn]))
    place.heading += turns.find((turn) => isClear(place.heading + turn)) ?? Math.PI
  }
  const next = onward(mark, place.heading, distance)
  if (roomAt(map, next) >= strollRoom - 1) Object.assign(mark, next)
}
