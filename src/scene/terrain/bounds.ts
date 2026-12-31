import type { RealmMap } from '../../world/realmMap'

export type Bounds = { west: number; east: number; north: number; south: number }

const margin = 30

export const boundsOf = ({ radius, arena }: RealmMap): Bounds => ({
  west: Math.min(-radius, arena.position.x - arena.radius) - margin,
  east: Math.max(radius, arena.position.x + arena.radius) + margin,
  north: Math.min(-radius, arena.position.z - arena.radius) - margin,
  south: radius + margin,
})
