import { changeProfile, currentProfile } from '../profile/profile'
import type { WeaponId } from '../world/arsenal'

export const hasDiscovered = (weapon: WeaponId) => currentProfile().evolutionsDiscovered.includes(weapon)

export const rememberEvolution = (weapon: WeaponId) => {
  if (!hasDiscovered(weapon)) changeProfile({ evolutionsDiscovered: [...currentProfile().evolutionsDiscovered, weapon] })
}
