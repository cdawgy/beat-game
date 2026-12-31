import { isAboutToFall } from './climb/fallenGround'
import { costToGoal } from './flowField'
import { kindAt, mapOf, roomAt } from './mapOf'
import { distanceBetween, type Point } from './maths'
import { pursuitField } from './pursuit'
import type { Battle } from './state'
import { twistOf } from './twists/twistList'
import { isInView } from './view'

const nearestSpawn = 24
const furthestSpawn = 50
const viewMargin = 2
const attempts = 28
const longestDetour = 1.9
const arenaSpawnDistance = 18
const arenaSpawnStep = 2

const justOutOfView = (player: Point): Point => {
  const angle = Math.random() * Math.PI * 2
  const pointAt = (distance: number) => ({ x: player.x + Math.sin(angle) * distance, z: player.z + Math.cos(angle) * distance })
  let distance = nearestSpawn
  while (distance < furthestSpawn && isInView(player, pointAt(distance), viewMargin)) distance += 2
  return pointAt(distance + Math.random() * 3)
}

const spawnInArena = (battle: Battle, player: Point): Point => {
  const map = mapOf(battle)
  const { position, radius } = map.arena
  const pointAt = (angle: number, reach: number) => ({ x: position.x + Math.sin(angle) * reach, z: position.z + Math.cos(angle) * reach })
  let furthest = position
  for (let attempt = 0; attempt < 8; attempt++) {
    const angle = Math.random() * Math.PI * 2
    let reach = radius - 2
    while (reach > arenaSpawnStep && kindAt(map, pointAt(angle, reach)) === 'deepWater') reach -= arenaSpawnStep
    const point = pointAt(angle, reach)
    if (distanceBetween(point, player) > arenaSpawnDistance) return point
    if (distanceBetween(point, player) > distanceBetween(furthest, player)) furthest = point
  }
  return furthest
}

export const spawnPointOutOfView = (battle: Battle, player: Point, accepts: (point: Point) => boolean = () => true, pointFor: (player: Point, attempt: number, attempts: number) => Point = justOutOfView): Point | null => {
  const map = mapOf(battle)
  const field = pursuitField(battle, player)
  for (let attempt = 0; attempt < attempts; attempt++) {
    const point = pointFor(player, attempt, attempts)
    if (!accepts(point)) continue
    if (point.z < map.corridorEntrance.z + 3 || roomAt(map, point) < 1.2 || isAboutToFall(map, battle.climb, point)) continue
    if (costToGoal(field, point) < distanceBetween(point, player) * longestDetour) return point
  }
  return null
}

export const findSpawnPoint = (battle: Battle, player: Point): Point | null => {
  const chosen = twistOf(battle)?.spawnPoint?.(battle, player)
  if (chosen) return { ...chosen }
  if (battle.stage !== 'travelling') return spawnInArena(battle, player)
  return spawnPointOutOfView(battle, player)
}
