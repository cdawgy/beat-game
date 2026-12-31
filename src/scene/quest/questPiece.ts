import { Group, Mesh } from 'three'
import type { BattleEvents } from '../../world/state'
import type { Frame } from '../frame'
import type { PropMaterials } from '../world/instances'
import type { Prop } from '../world/parts'

export type QuestPiece = { group: Group; update(frame: Frame): void; react?(events: BattleEvents, frame: Frame): void }

export const standing = (prop: Prop, materials: PropMaterials) => {
  const group = new Group()
  if (prop.solid) group.add(new Mesh(prop.solid, materials.solid))
  if (prop.glow) group.add(new Mesh(prop.glow, materials.glow))
  return group
}
