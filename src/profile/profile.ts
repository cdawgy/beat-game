import type { EarnedId, ItemId, Loadout, WeaponId } from '../world/arsenal'
import { firstHero, startingLoadoutOf, type HeroId } from '../world/heroes'
import { firstLevel, type LevelId } from '../world/levels'
import type { UpgradeId } from './boosts'
import { defaultSettings, letMusicLead, type Settings } from './settings'
import { readStored, writeStored } from './storage'

export type LastRun = { hero?: HeroId; loadout: Loadout; evolved: WeaponId[] }
export type LevelRecord = { furthestRealm: number; longestRunSeconds: number; wins: number; fastestWinSeconds: number | null }
export type Profile = {
  version: 2
  gold: number
  goldEarned: number
  unlocked: EarnedId[]
  boostLevels: Record<UpgradeId, number>
  resurrections: number
  itemsSeen: ItemId[]
  evolutionsDiscovered: WeaponId[]
  slain: Record<string, number>
  runs: number
  hasSeenGuide: boolean
  levelRecords: Partial<Record<LevelId, LevelRecord>>
  lastRun: LastRun
  heroesFreed: HeroId[]
  feats: string[]
  chosenHero: HeroId
  chosenLevel: LevelId
  settings: Settings
}

const profileKey = 'beatwalker.profile'
const earlierDiscoveriesKey = 'beatwalker.discoveredEvolutions'
const noBoostLevels: Record<UpgradeId, number> = { damage: 0, health: 0, pickupRange: 0, moveSpeed: 0, experience: 0, gold: 0, reroll: 0, skip: 0, banish: 0, slots: 0 }

const noRecord: LevelRecord = { furthestRealm: 0, longestRunSeconds: 0, wins: 0, fastestWinSeconds: null }

const createProfile = (): Profile => ({
  version: 2,
  gold: 0,
  goldEarned: 0,
  unlocked: [],
  boostLevels: { ...noBoostLevels },
  resurrections: 0,
  itemsSeen: ['runicHammer'],
  evolutionsDiscovered: readStored<WeaponId[]>(earlierDiscoveriesKey) ?? [],
  slain: {},
  runs: 0,
  hasSeenGuide: false,
  levelRecords: {},
  lastRun: { hero: firstHero.id, loadout: startingLoadoutOf(firstHero), evolved: [] },
  heroesFreed: [],
  feats: [],
  chosenHero: firstHero.id,
  chosenLevel: firstLevel.id,
  settings: defaultSettings(),
})

const recallProfile = (): Profile => {
  const fresh = createProfile()
  const found = readStored<Partial<Profile & LevelRecord>>(profileKey)
  if (!found || typeof found !== 'object') return fresh
  const { furthestRealm = 0, longestRunSeconds = 0, wins = 0, fastestWinSeconds = null, ...stored } = found
  const recordFromBeforeLevels = { dragonRoad: { furthestRealm, longestRunSeconds, wins, fastestWinSeconds } }
  const settings = { ...fresh.settings, ...stored.settings }
  const isFromBeforeMusicLed = stored.version !== fresh.version
  return {
    ...fresh,
    goldEarned: stored.gold ?? 0,
    ...stored,
    version: fresh.version,
    levelRecords: stored.levelRecords ?? recordFromBeforeLevels,
    boostLevels: { ...fresh.boostLevels, ...stored.boostLevels },
    settings: isFromBeforeMusicLed ? letMusicLead(settings) : settings,
  }
}

let profile = recallProfile()
const listeners = new Set<(profile: Profile) => void>()

export const currentProfile = () => profile

export const recordOf = ({ levelRecords }: Profile, level: LevelId): LevelRecord => levelRecords[level] ?? noRecord

export const changeProfile = (changes: Partial<Profile>) => {
  profile = { ...profile, ...changes }
  writeStored(profileKey, profile)
  listeners.forEach((listener) => listener(profile))
}

export const onProfileChange = (listener: (profile: Profile) => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const currentSettings = () => profile.settings

export const changeSettings = (changes: Partial<Settings>) => changeProfile({ settings: { ...profile.settings, ...changes } })

export const onSettingsChange = (listener: (settings: Settings) => void) => {
  let known = profile.settings
  return onProfileChange((changed) => {
    if (changed.settings === known) return
    known = changed.settings
    listener(known)
  })
}

export const resetProgress = () => changeProfile({ ...createProfile(), evolutionsDiscovered: [], settings: profile.settings })
