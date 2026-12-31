import type { WeaponId } from './arsenal'
import { heroOf } from './heroes'
import { stepsPerBar } from './rhythm'
import type { Battle } from './state'

const stepsBehind = 1

export const repeatForSecondSelf = (battle: Battle, weapon: WeaponId, step: number) => {
  const { secondSelf } = heroOf(battle)
  if (!secondSelf) return
  const made = (battle.attacksMade[weapon] ?? 0) + 1
  battle.attacksMade[weapon] = made
  if (made % secondSelf.every === 0) battle.echoes.push({ weapon, bar: (step + stepsBehind) / stepsPerBar, strength: 1 })
}
