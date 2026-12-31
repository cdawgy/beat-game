import type { Deed } from '../profile/deedKinds'
import type { PassiveId } from '../relics/relicList'
import type { WeaponId } from '../weapons/weaponList'
import type { Craft } from './combat'
import type { Groove } from './grooves'

export type { PassiveId } from '../relics/relicList'
export type { WeaponId } from '../weapons/weaponList'

export type ItemId = WeaponId | PassiveId
export type EarnedId = ItemId
export type Loadout = Partial<Record<ItemId, number>>
export type WeaponStats = { damage: number; size: number; hitsPerBar: number; shots: number; reachThrough: number }

export type Appearance = { name: string; rune: string; colour: string; introduction: string }
export type Upgrade = { text: string } & Partial<WeaponStats>
export type Weapon = Appearance & Craft & {
  pair: PassiveId
  evolution: { name: string; description: string; gains?: Partial<WeaponStats> }
  base: WeaponStats
  follows: (groove: Groove) => number[]
  upgrades: Upgrade[]
  deed?: Deed
}

export type RelicPower =
  | 'size' | 'damage' | 'attacksPerBar' | 'mirroring' | 'duration' | 'burn' | 'luck' | 'criticalChance' | 'criticalStrength' | 'echoChance' | 'chill'
  | 'pace' | 'damageBlocked' | 'dodgeChance' | 'secondsSafe' | 'thorns' | 'healingPerSecond' | 'drainChance' | 'rising'
  | 'learning' | 'worth' | 'hordeSize' | 'pull'
type GainPerLevel = number | ((level: number) => number)
type OneOrMorePowers = { [Power in RelicPower]: Record<Power, GainPerLevel> & Partial<Record<RelicPower, GainPerLevel>> }[RelicPower]
export type Passive = Appearance & { maxLevel: number; powers: OneOrMorePowers; deed?: Deed }
