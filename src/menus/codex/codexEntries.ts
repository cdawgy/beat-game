import { deedOf, isWaiting, itemsUnlockedBy } from '../../profile/deeds'
import { currentProfile } from '../../profile/profile'
import { highestLevelOf, passiveIds, weaponIds, type ItemId, type WeaponId } from '../../world/arsenal'

export type ChapterId = 'weapons' | 'evolutions' | 'relics'

export type CodexEntry = { key: string; chapter: ChapterId; id: ItemId; isEvolved: boolean }

export const chapters: { id: ChapterId; title: string; rune: string }[] = [
  { id: 'weapons', title: 'Weapons', rune: 'ᛏ' },
  { id: 'evolutions', title: 'Evolutions', rune: 'ᛊ' },
  { id: 'relics', title: 'Relics', rune: 'ᛟ' },
]

const entry = (chapter: ChapterId, id: ItemId): CodexEntry => ({ key: `${chapter}.${id}`, chapter, id, isEvolved: chapter === 'evolutions' })

export const codexEntries: CodexEntry[] = [
  ...weaponIds.map((id) => entry('weapons', id)),
  ...weaponIds.map((id) => entry('evolutions', id)),
  ...passiveIds.map((id) => entry('relics', id)),
]

export const isFound = ({ id, isEvolved }: CodexEntry) => {
  const { itemsSeen, evolutionsDiscovered } = currentProfile()
  return isEvolved ? evolutionsDiscovered.includes(id as WeaponId) : itemsSeen.includes(id)
}

export const lockedDeedOf = ({ id }: CodexEntry) => (itemsUnlockedBy(currentProfile()).includes(id) ? null : isWaiting(id) ? 'Waiting for a later level.' : `${deedOf(id)} Then it can appear in your runs.`)

export const hasEvolutionBeenFound = (weapon: WeaponId) => currentProfile().evolutionsDiscovered.includes(weapon)

export const levelsOf = (id: ItemId) => highestLevelOf(id)

export const foundInCodex = (entries = codexEntries) => [entries.filter(isFound).length, entries.length]
