import type { Object3D } from 'three'
import type { Realm } from '../../world/realms'

export type StateName = 'moving' | 'windingUp' | 'dashing' | 'attacking' | 'hit' | 'elite'
export type Tick = { elapsed: number; seconds: number; barPosition: number; beatPulse: number; isAnimating: boolean; states: Record<StateName, boolean> }
export type Exhibit = { object: Object3D; update(tick: Tick): void; dispose(): void }

export type Entry = {
  id: string
  name: string
  group: string
  kind: string
  sourceFile: string
  soundIds: string[]
  states: StateName[]
  realm?: Realm
  viewRadius?: number
  make?: () => Exhibit
}
