import { kindAt } from '../../mapOf'
import type { Point } from '../../maths'
import { obstaclesNear } from '../../obstacleLookup'
import type { RealmMap } from '../../realmMap'

export const leeReach = 7
const leeMargin = 0.6
const leastStone = 1
const wallSteps = [1.2, 2.6, 4, 5.4, leeReach]
const stoneProbes = [1.5, 4.5, 7.5]
const probe = { x: 0, z: 0 }

const lookUpwind = (point: Point, heading: Point, distance: number) => {
  probe.x = point.x - heading.x * distance
  probe.z = point.z - heading.z * distance
  return probe
}

export const isInLee = (map: RealmMap, point: Point, heading: Point) => {
  for (const distance of wallSteps) if (kindAt(map, lookUpwind(point, heading, distance)) === 'mountain') return true
  for (const distance of stoneProbes) {
    for (const { position, radius } of obstaclesNear(map, lookUpwind(point, heading, distance))) {
      if (radius < leastStone) continue
      const x = position.x - point.x
      const z = position.z - point.z
      const upwind = -(x * heading.x + z * heading.z)
      if (upwind > 0 && upwind - radius < leeReach && Math.abs(x * heading.z - z * heading.x) < radius + leeMargin) return true
    }
  }
  return false
}
