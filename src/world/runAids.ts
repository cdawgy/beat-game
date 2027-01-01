import { availableUpgrades, drawUpgradeChoices, slotsPerKind, type ItemId } from './arsenal'
import { heroOf } from './heroes'
import { shuffle } from './maths'
import type { Battle } from './state'

export type AidId = 'reroll' | 'skip' | 'banish'
export type AidsLeft = Record<AidId, number>
export type RunAids = { uses: AidsLeft; extraSlots: number }

export const aidIds: AidId[] = ['reroll', 'skip', 'banish']
export const noAids: RunAids = { uses: { reroll: 0, skip: 0, banish: 0 }, extraSlots: 0 }
export const slotsWith = ({ extraSlots }: RunAids) => slotsPerKind + extraSlots

const limitsOf = ({ aids, banished }: Battle, shown: ItemId[]) => ({ slots: slotsWith(aids), leftOut: [...banished, ...shown] })

export const drawCards = (battle: Battle, shown: ItemId[] = []) => drawUpgradeChoices(battle.loadout, battle.unlocked, heroOf(battle).cards, limitsOf(battle, shown))

const hasOtherCards = (battle: Battle, shown: ItemId[]) => availableUpgrades(battle.loadout, battle.unlocked, limitsOf(battle, shown)).length > 0

export const canUseAid = (battle: Battle, aid: AidId, shown: ItemId[]) => battle.aidsLeft[aid] > 0 && (aid !== 'reroll' || hasOtherCards(battle, shown))

const spendAid = ({ aidsLeft }: Battle, aid: AidId) => (aidsLeft[aid] -= 1)

export const rerollCards = (battle: Battle, shown: ItemId[]) => {
  spendAid(battle, 'reroll')
  const fresh = drawCards(battle, shown)
  return [...fresh, ...shuffle(shown).slice(0, Math.max(0, shown.length - fresh.length))]
}

export const banishCard = (battle: Battle, shown: ItemId[], item: ItemId) => {
  spendAid(battle, 'banish')
  battle.banished = [...battle.banished, item]
  const [replacement] = drawCards(battle, shown)
  return replacement ? shown.map((card) => (card === item ? replacement : card)) : shown.filter((card) => card !== item)
}

export const spendSkip = (battle: Battle) => spendAid(battle, 'skip')
