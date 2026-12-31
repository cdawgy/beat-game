import { weapons } from '../weapons/weaponList'
import type { Loadout, Weapon, WeaponId, WeaponStats } from './arsenalTypes'
import { damageGain, extraAttacksPerBar, sizeGain } from './relics'
import { stepsPerBar } from './rhythm'

const evolvedDamage = 1.6

const addTo = (stats: WeaponStats, gains: Partial<WeaponStats>) => {
  stats.damage += gains.damage ?? 0
  stats.size += gains.size ?? 0
  stats.hitsPerBar += gains.hitsPerBar ?? 0
  stats.shots += gains.shots ?? 0
  stats.reachThrough += gains.reachThrough ?? 0
}

export const weaponStats = (id: WeaponId, loadout: Loadout, evolved: WeaponId[]): WeaponStats => {
  const { base, upgrades, evolution }: Weapon = weapons[id]
  const stats = { ...base }
  upgrades.slice(0, (loadout[id] ?? 1) - 1).forEach((upgrade) => addTo(stats, upgrade))
  if (evolved.includes(id)) {
    stats.damage *= evolvedDamage
    addTo(stats, evolution.gains ?? {})
  }
  stats.damage *= damageGain(loadout)
  stats.size *= sizeGain(loadout)
  stats.hitsPerBar = Math.min(stepsPerBar, stats.hitsPerBar + extraAttacksPerBar(loadout))
  return stats
}
