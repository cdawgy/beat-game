import { kindAt, roomAt } from './mapOf'
import { distanceBetween, type Point } from './maths'
import { obstaclesNear } from './obstacleLookup'
import type { RealmMap } from './realmMap'

export const wading = 0.55
const longestStride = 0.7
const slopeSpan = 0.8
const mostCorrections = 4
const slipperiness = 0.7
const pinnedShare = 0.4

export const paceAt = (map: RealmMap, point: Point) => (kindAt(map, point) === 'shallowWater' ? wading : 1)

export const wayOut = (map: RealmMap, { x, z }: Point): Point | null => {
  const slopeX = roomAt(map, { x: x + slopeSpan, z }) - roomAt(map, { x: x - slopeSpan, z })
  const slopeZ = roomAt(map, { x, z: z + slopeSpan }) - roomAt(map, { x, z: z - slopeSpan })
  const steepness = Math.hypot(slopeX, slopeZ)
  return steepness < 0.01 ? null : { x: slopeX / steepness, z: slopeZ / steepness }
}

export const keepOnLand = (map: RealmMap, position: Point, margin: number) => {
  let hasTouched = false
  for (let correction = 0; correction < mostCorrections; correction++) {
    const missing = margin - roomAt(map, position)
    if (missing <= 0) break
    hasTouched = true
    const outward = wayOut(map, position)
    if (!outward) break
    position.x += outward.x * (missing + 0.01)
    position.z += outward.z * (missing + 0.01)
  }
  return hasTouched
}

const slideAroundObstacles = (map: RealmMap, position: Point, bodyRadius: number, stepX: number, stepZ: number) => {
  for (const obstacle of obstaclesNear(map, position)) {
    const reach = obstacle.radius + bodyRadius
    const distance = distanceBetween(position, obstacle.position) || 0.001
    if (distance >= reach) continue
    const outX = (position.x - obstacle.position.x) / distance
    const outZ = (position.z - obstacle.position.z) / distance
    const side = stepX * outZ - stepZ * outX >= 0 ? 1 : -1
    const slip = (reach - distance) * slipperiness * side
    position.x = obstacle.position.x + outX * reach + outZ * slip
    position.z = obstacle.position.z + outZ * reach - outX * slip
  }
}

export const walk = (map: RealmMap, position: Point, stepX: number, stepZ: number, bodyRadius: number) => {
  const strides = Math.max(1, Math.ceil(Math.hypot(stepX, stepZ) / longestStride))
  let hasTouched = false
  for (let stride = 0; stride < strides; stride++) {
    const { x, z } = position
    position.x += stepX / strides
    position.z += stepZ / strides
    slideAroundObstacles(map, position, bodyRadius, stepX, stepZ)
    if (!keepOnLand(map, position, bodyRadius)) continue
    hasTouched = true
    if (roomAt(map, position) < bodyRadius * pinnedShare && roomAt(map, { x, z }) > roomAt(map, position)) Object.assign(position, { x, z })
  }
  return hasTouched
}
