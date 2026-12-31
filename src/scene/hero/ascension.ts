import type { WeaponId } from '../../world/arsenal'
import { weaponLooks } from '../items/itemLooks'
import type { Anatomy } from './anatomy'

export const ascend = (id: WeaponId, anatomy: Anatomy) => weaponLooks[id].ascended?.(anatomy) ?? []
