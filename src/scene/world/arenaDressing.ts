import type { Group } from 'three'
import type { Point } from '../../world/maths'
import type { RealmMap } from '../../world/realmMap'
import type { GroundGlow } from './groundGlows'
import type { Placement, PropMaterials } from './instances'
import { createRandom } from './random'

type Ring = { reach: number; count: number; from?: number; size?: number; wobble?: number; y?: number; southSize?: number; facesIn?: boolean }

const entranceHalfAngle = 0.62

export const createRing = (map: RealmMap) => {
  const random = createRandom(401)
  return ({ reach, count, from = 0, size = 1, wobble = 0, y = 0, southSize = 0.35, facesIn = true }: Ring) =>
    Array.from({ length: count }, (_, index) => ((index + 0.5) / count) * Math.PI * 2 + from)
      .filter((angle) => Math.cos(angle) < Math.cos(entranceHalfAngle))
      .map((angle) => {
        const radius = map.arena.radius + reach + random() * wobble
        const southness = Math.max(0, Math.cos(angle))
        return {
          x: map.arena.position.x + Math.sin(angle) * radius,
          y,
          z: map.arena.position.z + Math.cos(angle) * radius,
          turn: facesIn ? angle + Math.PI : random() * Math.PI * 2,
          size: size * (1 - southness * (1 - southSize)) * (1 - wobble * 0.02 + random() * wobble * 0.04),
        }
      })
}

export const glowsAt = (placements: Placement[], radius: number, hex: string): GroundGlow[] => placements.map(({ x, z }) => ({ x, z, radius, hex }))

export const inward = (map: RealmMap, placements: Placement[], distance: number) =>
  placements.map(({ x, z }) => {
    const away = Math.hypot(x - map.arena.position.x, z - map.arena.position.z)
    return { x: x - ((x - map.arena.position.x) / away) * distance, z: z - ((z - map.arena.position.z) / away) * distance }
  })

export const mouthOf = (map: RealmMap, reach: number, size: number) =>
  [-1, 1].map((side) => ({ x: map.arenaEntrance.x + side * reach, z: map.arenaEntrance.z + 5, turn: side, size }))

export type Dressing = (map: RealmMap, materials: PropMaterials) => { pieces: Group[]; glows: GroundGlow[]; windows?: Point[] }
