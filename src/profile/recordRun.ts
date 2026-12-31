import type { EarnedId, ItemId, Loadout, WeaponId } from '../world/arsenal'
import type { HeroId } from '../world/heroes'
import type { LevelId } from '../world/levels'
import { deedsDone, itemsUnlockedBy } from './deeds'
import { changeProfile, currentProfile, recordOf, type LevelRecord } from './profile'

type Journey = { levelId: LevelId; realmIndex: number; secondsSurvived: number; isVictory: boolean }
export type RunSummary = {
  hero: HeroId
  gold: number
  slain: Record<string, number>
  itemsSeen: ItemId[]
  evolved: WeaponId[]
  loadout: Loadout
  feats: string[]
  journey: Journey | null
}

const addCounts = (known: Record<string, number>, gained: Record<string, number>) =>
  Object.entries(gained).reduce((total, [creature, count]) => ({ ...total, [creature]: (total[creature] ?? 0) + count }), known)

const joined = <Entry>(known: Entry[], gained: Entry[]) => [...new Set([...known, ...gained])]

const improved = (known: LevelRecord, { realmIndex, secondsSurvived, isVictory }: Journey): LevelRecord => ({
  furthestRealm: Math.max(known.furthestRealm, realmIndex),
  longestRunSeconds: Math.max(known.longestRunSeconds, secondsSurvived),
  wins: known.wins + (isVictory ? 1 : 0),
  fastestWinSeconds: isVictory ? Math.min(known.fastestWinSeconds ?? Infinity, secondsSurvived) : known.fastestWinSeconds,
})

export const recordRun = ({ hero, gold, slain, itemsSeen, evolved, loadout, feats, journey }: RunSummary): EarnedId[] => {
  const known = currentProfile()
  const before: ItemId[] = itemsUnlockedBy(known)
  changeProfile({
    gold: known.gold + Math.round(gold),
    goldEarned: known.goldEarned + Math.round(gold),
    slain: addCounts(known.slain, slain),
    itemsSeen: joined(known.itemsSeen, itemsSeen),
    evolutionsDiscovered: joined(known.evolutionsDiscovered, evolved),
    runs: known.runs + 1,
    feats: joined(known.feats, feats),
    levelRecords: journey ? { ...known.levelRecords, [journey.levelId]: improved(recordOf(known, journey.levelId), journey) } : known.levelRecords,
    lastRun: { hero, loadout, evolved },
  })
  const unlocked = deedsDone(currentProfile())
  changeProfile({ unlocked: joined(known.unlocked, unlocked) })
  return unlocked.filter((id) => !before.includes(id))
}
