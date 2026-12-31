import { passiveIds, relics } from '../relics/relicList'
import type { Loadout, PassiveId, RelicPower } from './arsenalTypes'

const gainAt = (id: PassiveId, power: RelicPower, level: number) => {
  const gain = relics[id].powers[power] ?? 0
  return typeof gain === 'function' ? gain(level) : gain * level
}

const total = (power: RelicPower, startingAt = 0) => {
  const givers = passiveIds.filter((id) => relics[id].powers[power])
  return (loadout: Loadout) => startingAt + givers.reduce((sum, id) => sum + (loadout[id] ? gainAt(id, power, loadout[id]) : 0), 0)
}

export const sizeGain = total('size', 1)
export const damageGain = total('damage', 1)
export const extraAttacksPerBar = total('attacksPerBar')
export const mirroringOf = total('mirroring')
export const durationScale = total('duration', 1)
export const burnShare = total('burn')
export const luckOf = total('luck')
export const criticalStrength = total('criticalStrength', 2)
export const echoChance = total('echoChance')
export const chillOfHits = total('chill')
export const paceGain = total('pace', 1)
export const dodgeChance = total('dodgeChance')
export const safetyGain = total('secondsSafe')
export const thornDamage = total('thorns')
export const healingPerSecond = total('healingPerSecond')
export const drainChance = total('drainChance')
export const risingShare = total('rising')
export const learningGain = total('learning', 1)
export const worthGain = total('worth', 1)
export const hordeGain = total('hordeSize', 1)
export const pullGain = total('pull', 1)

const damageBlocked = total('damageBlocked')
export const damageTakenShare = (loadout: Loadout) => 1 - damageBlocked(loadout)

const extraCriticalChance = total('criticalChance')
export const criticalChance = (loadout: Loadout) => 0.04 + 0.07 * luckOf(loadout) + extraCriticalChance(loadout)

export const chillSeconds = 1.2

export const extrasOnStep = (loadout: Loadout, step: number) => {
  const level = mirroringOf(loadout)
  return level >= 5 ? 2 : level >= 3 || (level === 2 && step % 8 < 6) || (level === 1 && step % 8 < 4) ? 1 : 0
}
