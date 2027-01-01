import type { AidId } from '../world/runAids'

export type BoostId = 'damage' | 'health' | 'pickupRange' | 'moveSpeed' | 'experience' | 'gold'
export type UpgradeId = BoostId | AidId | 'slots'
export type Boosts = Record<BoostId, number>

export const noBoosts: Boosts = { damage: 1, health: 1, pickupRange: 1, moveSpeed: 1, experience: 1, gold: 1 }
