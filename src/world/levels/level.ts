import type { PassiveId, WeaponId } from '../arsenalTypes'
import type { HeroId } from '../heroes'
import type { LevelId } from '../levels'
import type { RealmId } from '../realms'
import type { Realm } from '../realms/realm'
import type { RescueId } from '../rescues/rescueList'

export type HiddenHero = { hero: HeroId; realm: RealmId; rescue: RescueId; needs?: WeaponId; hint: string; nearby?: string }

export type Level = {
  id: LevelId
  name: string
  description: string
  victory: string
  realms: [Realm, ...Realm[]]
  prizes: { weapon: WeaponId; relic: PassiveId }
  hiddenHero?: HiddenHero
  isUnfinished?: true
}
