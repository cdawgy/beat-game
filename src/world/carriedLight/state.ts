import type { Point } from '../maths'

export type PyreKind = 'road' | 'great' | 'arena'

export type Pyre = { kind: PyreKind; position: Point; landmark: number; charge: number; isLit: boolean }

export type CarriedLightState = {
  kind: 'carriedLight'
  flame: number
  regained: number
  bearer: Point
  pyres: Pyre[]
  isSeekingPyre: boolean
  biteAtBar: number | null
  bite: number
  bossBars: number
  nextSnuffAt: number
  snuffing: { pyre: number; atBar: number } | null
  snuffed: number
}
