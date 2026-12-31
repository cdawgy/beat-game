import type { PassiveId, WeaponId } from '../arsenalTypes'
import type { HeroId } from '../heroes'
import type { LevelId } from '../levels'
import type { RealmId } from '../realms'
import type { Realm } from '../realms/realm'

export type Level = {
  id: LevelId
  name: string
  description: string
  victory: string
  realms: [Realm, ...Realm[]]
  prizes: { weapon: WeaponId; relic: PassiveId }
  hiddenHero?: { hero: HeroId; realm: RealmId }
  isUnfinished?: true
}
