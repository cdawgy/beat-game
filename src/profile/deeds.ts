import { firstItems, isWeapon, passiveIds, passives, weaponIds, weapons, type EarnedId, type ItemId } from '../world/arsenal'
import { everyLevel } from '../world/levels'
import type { Profile } from './profile'

const deedFor = (id: ItemId) => (isWeapon(id) ? weapons[id] : passives[id]).deed
const isPrizeOfALevel = (id: ItemId) => everyLevel.some(({ prizes }) => prizes.weapon === id || prizes.relic === id)
const isDone = (id: EarnedId, profile: Profile) => isPrizeOfALevel(id) && (deedFor(id)?.isDone(profile) ?? false)

export const earnedIds: EarnedId[] = [...weaponIds, ...passiveIds].filter(deedFor)
export const isWaiting = (id: ItemId) => Boolean(deedFor(id)) && !isPrizeOfALevel(id)
export const deedOf = (id: ItemId): string | null => deedFor(id)?.description ?? null
export const deedsDone = (profile: Profile): EarnedId[] => earnedIds.filter((id) => isDone(id, profile))
export const itemsUnlockedBy = (profile: Profile): ItemId[] => [...firstItems, ...earnedIds.filter((id) => profile.unlocked.includes(id) || isDone(id, profile))]
