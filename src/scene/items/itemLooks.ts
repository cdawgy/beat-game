import type { Group } from 'three'
import { piecesOf } from '../../pieces'
import { passiveIds } from '../../relics/relicList'
import { weaponIds } from '../../weapons/weaponList'
import type { CreateAttack } from '../effects/arsenal/kit'
import type { Anatomy } from '../hero/anatomy'
import type { Piece, Wearing } from '../hero/equipment'

export type RelicLook = { model: () => Group; worn?: (wearing: Wearing) => Piece[] }
export type WeaponLook = RelicLook & { divineModel: () => Group; ascended?: (anatomy: Anatomy) => Piece[]; effect: CreateAttack | 'shared' }

export const relicLooks = piecesOf(passiveIds, import.meta.glob<RelicLook>('../../relics/*/look.ts', { eager: true, import: 'look' }))
export const weaponLooks = piecesOf(weaponIds, import.meta.glob<WeaponLook>('../../weapons/*/look.ts', { eager: true, import: 'look' }))
