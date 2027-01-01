import { damageGrowth, traits } from './creatures'
import type { Battle, Enemy } from './state'
import type { Shape } from './strikeShapes'

export const eliteStrength = 1.3

export const callStrikes = (battle: Battle, source: Enemy, shapes: Shape[], callBar: number) => {
  source.rootedUntilBar = callBar + 1
  const damage = traits[source.kind].strikeDamage * damageGrowth(battle) * (source.isElite ? eliteStrength : 1)
  shapes.forEach((shape) => battle.strikes.push({ ...shape, damage, kind: source.kind, source, callBar, hitBar: callBar + 1, hasLanded: false }))
}
