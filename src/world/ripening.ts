import { heroOf } from './heroes'
import type { Battle, Pickup } from './state'

export const isRipe = (battle: Battle, { droppedAtBar }: Pickup) => {
  const { ripening } = heroOf(battle)
  return Boolean(ripening && droppedAtBar !== undefined && battle.previousBar - droppedAtBar >= ripening.bars)
}

export const gemValue = (battle: Battle, gem: Pickup) => gem.value * (isRipe(battle, gem) ? 1 + heroOf(battle).ripening!.gain : 1)
