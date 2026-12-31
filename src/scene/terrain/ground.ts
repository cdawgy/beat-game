import { heightAt, kindAt } from '../../world/mapOf'
import type { Point } from '../../world/maths'
import type { RealmMap } from '../../world/realmMap'

export const shallowSurface = -0.04
export const deepSurface = -0.16
export const wadingDepth = 0.34

let shownMap: RealmMap | undefined

export const useGroundOf = (map: RealmMap) => {
  shownMap = map
}

export const isWading = (point: Point) => !!shownMap && kindAt(shownMap, point) === 'shallowWater'

export const isOverWater = (point: Point) => !!shownMap && !shownMap.climb && ['shallowWater', 'deepWater'].includes(kindAt(shownMap, point))

export const groundAt = (point: Point) => (shownMap ? heightAt(shownMap, point) - (isWading(point) ? wadingDepth : 0) : 0)

export const groundHeight = (x: number, z: number) => groundAt({ x, z })

export const hoverHeight = (x: number, z: number) => (shownMap ? heightAt(shownMap, { x, z }) : 0)

export const surfaceHeight = (map: RealmMap, point: Point) => {
  const kind = kindAt(map, point)
  if (kind === 'shallowWater') return shallowSurface
  return kind === 'deepWater' ? deepSurface : heightAt(map, point)
}
