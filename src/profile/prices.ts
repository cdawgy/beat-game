import type { UpgradeId } from './boosts'

const growthPerLevel = 1.2
const roundToFive = (amount: number) => Math.round(amount / 5) * 5
const growing = (firstPrice: number, levels: number) => Array.from({ length: levels }, (_, level) => roundToFive(firstPrice * growthPerLevel ** level))

export const pricesOf: Record<UpgradeId, number[]> = {
  damage: growing(60, 10),
  health: growing(60, 10),
  pickupRange: growing(40, 10),
  moveSpeed: growing(90, 5),
  experience: growing(90, 5),
  gold: growing(70, 5),
  reroll: growing(90, 5),
  skip: growing(50, 5),
  banish: growing(80, 5),
  slots: [4000, 10000],
}

export const resurrectionPrice = 1200
export const mostResurrections = 3
