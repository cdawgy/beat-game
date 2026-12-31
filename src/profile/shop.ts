import type { BoostId, Boosts } from './boosts'
import { changeProfile, currentProfile } from './profile'

export type ShopEntry = { id: BoostId; name: string; description: string; gainPerLevel: number; highestLevel: number; firstPrice: number }

const priceGrowth = 1.2

export const shopEntries: ShopEntry[] = [
  { id: 'damage', name: 'Might', description: 'Every weapon hits harder.', gainPerLevel: 0.01, highestLevel: 10, firstPrice: 60 },
  { id: 'health', name: 'Vigour', description: 'More health.', gainPerLevel: 0.02, highestLevel: 10, firstPrice: 60 },
  { id: 'pickupRange', name: 'Reach', description: 'Gems and gold come from further away.', gainPerLevel: 0.03, highestLevel: 10, firstPrice: 40 },
  { id: 'moveSpeed', name: 'Haste', description: 'Move faster.', gainPerLevel: 0.01, highestLevel: 5, firstPrice: 90 },
  { id: 'experience', name: 'Insight', description: 'Gain more XP.', gainPerLevel: 0.01, highestLevel: 5, firstPrice: 90 },
  { id: 'gold', name: 'Fortune', description: 'Find more gold.', gainPerLevel: 0.04, highestLevel: 5, firstPrice: 70 },
]

const roundToFive = (amount: number) => Math.round(amount / 5) * 5

export const levelOf = (id: BoostId) => currentProfile().boostLevels[id]
export const priceAtLevel = (entry: ShopEntry, level: number) => roundToFive(entry.firstPrice * priceGrowth ** level)
export const nextPrice = (entry: ShopEntry) => (levelOf(entry.id) < entry.highestLevel ? priceAtLevel(entry, levelOf(entry.id)) : null)

const spentOn = (entry: ShopEntry) => Array.from({ length: levelOf(entry.id) }, (_, level) => priceAtLevel(entry, level)).reduce((sum, price) => sum + price, 0)

export const buyBoost = (entry: ShopEntry) => {
  const price = nextPrice(entry)
  const { gold, boostLevels } = currentProfile()
  if (price === null || gold < price) return false
  changeProfile({ gold: gold - price, boostLevels: { ...boostLevels, [entry.id]: boostLevels[entry.id] + 1 } })
  return true
}

export const goldSpent = () => shopEntries.reduce((sum, entry) => sum + spentOn(entry), 0)

export const refundEverything = () => {
  const { gold, boostLevels } = currentProfile()
  changeProfile({ gold: gold + goldSpent(), boostLevels: Object.fromEntries(Object.keys(boostLevels).map((id) => [id, 0])) as typeof boostLevels })
}

export const boostsNow = () => Object.fromEntries(shopEntries.map((entry) => [entry.id, 1 + entry.gainPerLevel * levelOf(entry.id)])) as Boosts
