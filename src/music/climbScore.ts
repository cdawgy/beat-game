import type { Climb, ClimbPhase } from '../world/climb/climbClock'
import { zoneSections } from './sections'

export type ClimbHeard = Climb & { heardAtBar: number; isHeld: boolean }

const barsBeforePhase: Record<ClimbPhase, number> = { holding: 0, cracking: 16, falling: 24 }
const barsOfPhase: Record<ClimbPhase, number> = { holding: 16, cracking: 8, falling: 8 }
const islands = 3

export const barsPerClimbPart = 8
export const barsPerIsland = 32
export const barsOfClimb = islands * barsPerIsland

const startOf = (name: string) => zoneSections.slice(0, zoneSections.findIndex((section) => section.name === name)).reduce((total, { bars }) => total + bars, 0)
const partPlaces = ['breakdown', 'switchUp', 'lull', 'finale'].map(startOf)

export const climbBarAt = ({ island, phase, phaseShare, heardAtBar }: ClimbHeard, bar: number) =>
  Math.min(barsOfClimb, island * barsPerIsland + barsBeforePhase[phase] + Math.floor(phaseShare * barsOfPhase[phase]) + bar - Math.floor(heardAtBar))

export const islandOfClimbBar = (climbBar: number) => Math.min(islands - 1, Math.floor(climbBar / barsPerIsland))
export const placeOfClimbBar = (climbBar: number) => {
  const within = climbBar % barsPerIsland
  return partPlaces[Math.floor(within / barsPerClimbPart)] + (within % barsPerClimbPart)
}
export const barsLeftInClimbPart = (climbBar: number) => barsPerClimbPart - (climbBar % barsPerClimbPart)
