import { BufferAttribute, type BufferGeometry } from 'three'
import { combine } from './parts'
import type { Rig } from './rig/rig'

export type GaitStyle = 'hop' | 'stomp' | 'lumber' | 'scuttle' | 'gallop' | 'hover' | 'flutter'

export type Gait = { style: GaitStyle; height: number; elevation?: number }

export type Wings = { root: number; floor: number; strength: number }

export type Burst = { colour: string; glow: number }

export type Risen = { look: Creature; leftBehind: Creature }

export type Creature = { build: () => BufferGeometry[]; gait: Gait; scale?: number; wings?: Wings; isGhostly?: boolean; burst?: Burst; risen?: Risen; twin?: Creature; rig?: Rig }

export const addFlapWeights = (geometry: BufferGeometry, wings?: Wings) => {
  const places = geometry.getAttribute('position')
  const weightOf = (vertex: number) =>
    wings && places.getY(vertex) > wings.floor ? Math.max(Math.abs(places.getX(vertex)) - wings.root, 0) * wings.strength : 0
  geometry.setAttribute('flapWeight', new BufferAttribute(Float32Array.from({ length: places.count }, (_, vertex) => weightOf(vertex)), 1))
}

export const sculpt = ({ build, scale = 1, wings }: Creature) => {
  const geometry = combine(build())
  addFlapWeights(geometry, wings)
  geometry.scale(scale, scale, scale)
  geometry.computeBoundingBox()
  return geometry
}
