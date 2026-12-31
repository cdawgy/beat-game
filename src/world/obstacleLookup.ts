import type { Point } from './maths'
import type { MapObstacle, RealmMap } from './realmMap'

const plotSize = 8
const widestReach = 3
const none: MapObstacle[] = []
const lookups = new WeakMap<RealmMap, Map<number, MapObstacle[]>>()

const plotOf = (x: number, z: number) => Math.floor(x / plotSize) * 1000 + Math.floor(z / plotSize)

const buildLookup = (map: RealmMap) => {
  const plots = new Map<number, MapObstacle[]>()
  for (const obstacle of map.obstacles) {
    const { x, z } = obstacle.position
    const touched = new Set([-widestReach, widestReach].flatMap((alongX) => [-widestReach, widestReach].map((alongZ) => plotOf(x + alongX, z + alongZ))))
    touched.forEach((plot) => plots.set(plot, [...(plots.get(plot) ?? []), obstacle]))
  }
  lookups.set(map, plots)
  return plots
}

export const obstaclesNear = (map: RealmMap, { x, z }: Point) => (lookups.get(map) ?? buildLookup(map)).get(plotOf(x, z)) ?? none
