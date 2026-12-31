import type { Object3D } from 'three'
import type { BattleEvents } from '../../world/state'
import type { Frame } from '../frame'

export type EffectPart = {
  objects: Object3D[]
  update(frame: Frame): void
  react?(events: BattleEvents, frame: Frame): void
  clear?(): void
}
