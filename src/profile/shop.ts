import type { AidId, RunAids } from '../world/runAids'
import { slotsPerKind } from '../world/arsenal'
import type { BoostId, Boosts, UpgradeId } from './boosts'
import { mostResurrections, pricesOf, resurrectionPrice } from './prices'
import { changeProfile, currentProfile } from './profile'

export type ShopEntry = { id: UpgradeId; name: string; description: string; atFirst: string; describeLevel: (level: number) => string }
export type Shelf = { title: string; entries: ShopEntry[] }

const gainPerLevel: Record<BoostId, number> = { damage: 0.01, health: 0.02, pickupRange: 0.03, moveSpeed: 0.01, experience: 0.01, gold: 0.04 }
const boost = (id: BoostId, name: string, description: string): ShopEntry => ({ id, name, description, atFirst: 'No bonus yet', describeLevel: (level) => `+${Math.round(gainPerLevel[id] * level * 100)}%` })

const aid = (id: AidId, name: string, description: string): ShopEntry => ({ id, name, description, atFirst: 'None yet', describeLevel: (level) => `${level} a run` })
const describeSlots = (level: number) => `${slotsPerKind + level} of each`

export const shelves: Shelf[] = [
  {
    title: 'Boosts',
    entries: [
      boost('damage', 'Might', 'Every weapon hits harder.'),
      boost('health', 'Vigour', 'More health.'),
      boost('pickupRange', 'Reach', 'Gems and gold come from further away.'),
      boost('moveSpeed', 'Haste', 'Move faster.'),
      boost('experience', 'Insight', 'Gain more XP.'),
      boost('gold', 'Fortune', 'Find more gold.'),
    ],
  },
  {
    title: 'When you level up',
    entries: [
      aid('reroll', 'Reroll', 'Swap the cards for new ones.'),
      aid('skip', 'Skip', 'Take no card and gain a little XP.'),
      aid('banish', 'Banish', 'Pick a card that never comes back in that run.'),
    ],
  },
]

export const biggerPack: ShopEntry = { id: 'slots', name: 'Bigger pack', description: 'Carry one more weapon and one more relic.', atFirst: `${describeSlots(0)} now`, describeLevel: describeSlots }

const everyEntry = [...shelves.flatMap(({ entries }) => entries), biggerPack]

export const levelOf = (id: UpgradeId) => currentProfile().boostLevels[id]
export const highestLevelOf = ({ id }: ShopEntry) => pricesOf[id].length
export const nextPrice = ({ id }: ShopEntry): number | null => pricesOf[id][levelOf(id)] ?? null

const sum = (amounts: number[]) => amounts.reduce((total, amount) => total + amount, 0)
const spentOn = ({ id }: ShopEntry) => sum(pricesOf[id].slice(0, levelOf(id)))

export const buyUpgrade = (entry: ShopEntry) => {
  const price = nextPrice(entry)
  const { gold, boostLevels } = currentProfile()
  if (price === null || gold < price) return false
  changeProfile({ gold: gold - price, boostLevels: { ...boostLevels, [entry.id]: boostLevels[entry.id] + 1 } })
  return true
}

export const resurrectionsHeld = () => currentProfile().resurrections
export const priceOfResurrection = () => (resurrectionsHeld() < mostResurrections ? resurrectionPrice : null)

export const buyResurrection = () => {
  const price = priceOfResurrection()
  const { gold, resurrections } = currentProfile()
  if (price === null || gold < price) return false
  changeProfile({ gold: gold - price, resurrections: resurrections + 1 })
  return true
}

export const spendResurrection = () => changeProfile({ resurrections: resurrectionsHeld() - 1 })

export const goldSpent = () => sum(everyEntry.map(spentOn)) + resurrectionsHeld() * resurrectionPrice

export const refundEverything = () => {
  const { gold, boostLevels } = currentProfile()
  changeProfile({ gold: gold + goldSpent(), resurrections: 0, boostLevels: Object.fromEntries(Object.keys(boostLevels).map((id) => [id, 0])) as typeof boostLevels })
}

export const boostsNow = () => Object.fromEntries(Object.entries(gainPerLevel).map(([id, gain]) => [id, 1 + gain * levelOf(id as BoostId)])) as Boosts
export const aidsNow = (): RunAids => ({ uses: { reroll: levelOf('reroll'), skip: levelOf('skip'), banish: levelOf('banish') }, extraSlots: levelOf('slots') })
