import { passiveIds, relics } from '../relics/relicList'
import { weaponIds, weapons as everyWeapon } from '../weapons/weaponList'
import type { Appearance, ItemId, Loadout, Passive, PassiveId, Weapon, WeaponId } from './arsenalTypes'
import { completeBar, type Groove } from './grooves'
import { shuffle } from './maths'
import { luckOf } from './relics'
import { stepsPerBar } from './rhythm'
import { weaponStats } from './weaponStats'

export type { Appearance, EarnedId, ItemId, Loadout, PassiveId, WeaponId, WeaponStats } from './arsenalTypes'

export const slotsPerKind = 4
const ownedWeight = 1.8
const partnerWeight = 2.5

export const weapons: Record<WeaponId, Weapon> = everyWeapon
export const passives: Record<PassiveId, Passive> = relics
export const firstItems: ItemId[] = [...weaponIds.filter((id) => !weapons[id].deed), ...passiveIds.filter((id) => !passives[id].deed)]

export { passiveIds, weaponIds, weaponStats }

export const isWeapon = (id: ItemId): id is WeaponId => id in weapons
export const highestLevelOf = (id: ItemId) => (isWeapon(id) ? weapons[id].upgrades.length + 1 : passives[id].maxLevel)
export const ownedWeapons = (loadout: Loadout) => weaponIds.filter((id) => loadout[id])
export const ownedItems = (loadout: Loadout): ItemId[] => [...ownedWeapons(loadout), ...passiveIds.filter((id) => loadout[id])]
export const canImprove = (id: ItemId, loadout: Loadout) => (loadout[id] ?? 0) < highestLevelOf(id)

export const appearanceOf = (id: ItemId, evolved: WeaponId[] = []): Appearance => {
  if (!isWeapon(id)) return passives[id]
  return evolved.includes(id) ? { ...weapons[id], name: weapons[id].evolution.name, introduction: weapons[id].evolution.description } : weapons[id]
}

export const describeNextLevel = (id: ItemId, loadout: Loadout) => {
  const level = loadout[id] ?? 0
  return isWeapon(id) && level > 0 ? weapons[id].upgrades[level - 1].text : appearanceOf(id).introduction
}

export const partnerOf = (id: ItemId): ItemId => (isWeapon(id) ? weapons[id].pair : weaponIds.find((weapon) => weapons[weapon].pair === id)!)

export const stepsFollowing = (id: WeaponId, groove: Groove, count: number) => completeBar(weapons[id].follows(groove)).slice(0, count)

export const attackSteps = (id: WeaponId, loadout: Loadout, evolved: WeaponId[], groove: Groove, extraHits = 0) =>
  stepsFollowing(id, groove, Math.min(stepsPerBar, weaponStats(id, loadout, evolved).hitsPerBar + extraHits))

const drawWeighted = <T>(items: T[], weightOf: (item: T) => number, count: number) =>
  items
    .map((item) => ({ item, place: Math.random() ** (1 / weightOf(item)) }))
    .sort((first, second) => second.place - first.place)
    .slice(0, count)
    .map(({ item }) => item)

type DrawLimits = { slots?: number; leftOut?: ItemId[] }

export const availableUpgrades = (loadout: Loadout, unlocked: ItemId[], { slots = slotsPerKind, leftOut = [] }: DrawLimits = {}): ItemId[] => {
  const available = (ids: ItemId[]) => {
    const hasFreeSlot = ids.filter((id) => loadout[id]).length < slots
    return ids.filter((id) => !leftOut.includes(id) && (loadout[id] ? canImprove(id, loadout) : hasFreeSlot && unlocked.includes(id)))
  }
  return [...available(weaponIds), ...available(passiveIds)]
}

export const drawUpgradeChoices = (loadout: Loadout, unlocked: ItemId[], leastCards = 3, limits?: DrawLimits): ItemId[] => {
  const weightOf = (id: ItemId) => (loadout[id] ? ownedWeight : loadout[partnerOf(id)] ? partnerWeight : 1)
  const count = Math.max(leastCards, Math.random() < luckOf(loadout) * 0.15 ? 4 : 3)
  return drawWeighted(availableUpgrades(loadout, unlocked, limits), weightOf, count)
}

export const findEvolution = (loadout: Loadout, evolved: WeaponId[]) =>
  shuffle(ownedWeapons(loadout)).find((id) => !evolved.includes(id) && !canImprove(id, loadout) && loadout[weapons[id].pair])

export const weaponNearestEvolution = (loadout: Loadout): WeaponId | undefined => {
  const improvable = ownedWeapons(loadout).filter((id) => canImprove(id, loadout))
  const paired = improvable.filter((id) => loadout[weapons[id].pair])
  return (paired.length ? paired : improvable).sort((first, second) => loadout[second]! - loadout[first]!)[0]
}

export const countEnhancementUpgrades = (loadout: Loadout) =>
  1 + [1, 2, 3, 4].filter(() => Math.random() < 0.2 + 0.11 * luckOf(loadout)).length
