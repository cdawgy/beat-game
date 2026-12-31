import type { Group, Object3D } from 'three'
import { isWeapon, type ItemId, type Loadout } from '../../world/arsenal'
import { buildItemModel } from '../items/itemModels'
import { floating } from '../items/model'
import { relicLooks, weaponLooks } from '../items/itemLooks'
import { placed } from '../items/positioned'
import type { Anatomy } from './anatomy'
import { masteryOf } from './gear'

export type Piece = { object: Object3D; parent: Object3D }
export type Wearing = { anatomy: Anatomy; isEvolved: boolean; mastery: number; buildModel: () => Group }

const besideTheHead = ({ anatomy, buildModel }: Wearing): Piece[] => [{ object: floating(placed(buildModel(), -1.1, 2.3, -0.3, 0.3), 0.1), parent: anatomy.body }]

const wornBy = (id: ItemId) => (isWeapon(id) ? weaponLooks[id] : relicLooks[id]).worn ?? besideTheHead

export const wear = (id: ItemId, anatomy: Anatomy, loadout: Loadout, isEvolved: boolean) => wornBy(id)({ anatomy, isEvolved, mastery: masteryOf(id, loadout), buildModel: () => buildItemModel(id, isEvolved) })
