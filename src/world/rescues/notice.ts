import type { WeaponId } from '../arsenalTypes'
import { isMissingWeapon } from '../captive'
import { currentLevel } from '../progress'
import type { Battle } from '../state'
import { rescueOf } from './rescueList'

export type RescueNotice = { task: string; tally: string; share: number; missing: WeaponId | null }

export const noticeOf = (battle: Battle): RescueNotice | null => {
  const { captive } = battle
  const task = currentLevel(battle).hiddenHero?.nearby
  if (!captive?.isNear || captive.isFree || !task) return null
  return { task, tally: rescueOf(captive).tally?.(captive) ?? '', share: captive.share, missing: isMissingWeapon(battle, captive) ? captive.needs : null }
}
