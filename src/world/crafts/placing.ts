import type { WeaponId } from '../arsenalTypes'
import type { Battle, Placed } from '../state'

const mostOfOneWeapon = 64

type Placing = Omit<Placed, 'age' | 'hasTriggered'> & Partial<Pick<Placed, 'hasTriggered'>>

export const placedOf = (battle: Battle, weapon: WeaponId) => battle.placed.filter((placed) => placed.weapon === weapon)

export const place = (battle: Battle, placing: Placing, most = mostOfOneWeapon) => {
  const standing = placedOf(battle, placing.weapon)
  if (standing.length >= most) battle.placed = battle.placed.filter((placed) => placed !== standing[0])
  battle.placed.push({ hasTriggered: false, ...placing, position: { ...placing.position }, age: 0 })
}

export const agePlaced = (placed: Placed[], seconds: number) => {
  for (const each of placed) {
    each.age += seconds
    if (each.hasTriggered) each.secondsLeft -= seconds
  }
}

export const clearSpent = (battle: Battle) => {
  if (battle.placed.some(({ secondsLeft }) => secondsLeft <= 0)) battle.placed = battle.placed.filter(({ secondsLeft }) => secondsLeft > 0)
}
