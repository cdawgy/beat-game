import type { Realm } from '../world/realms'
import type { TwistMood } from '../world/twists/phraseClock'
import type { JourneyStage } from '../world/state'
import type { PlayStyle } from '../world/playStyle'
import type { ClimbHeard } from './climbScore'

export type MusicState = { realm: Realm; stage: JourneyStage; progress: number; zone: number; approach: number; bossHealth: number; weaponCount: number; intensity: number; climb: ClimbHeard | null; mood?: TwistMood | null } & PlayStyle

export const roles = ['drums', 'tops', 'sub', 'bass', 'hook', 'pads', 'effects'] as const
export type Role = (typeof roles)[number]
export type DeckId = 'left' | 'right'

const orbitsPerDeck = 10
const firstOrbit: Record<DeckId, number> = { left: 0, right: orbitsPerDeck }
export const orbitOf = (deck: DeckId, roleNumber: number) => firstOrbit[deck] + roleNumber
export const combatOrbits = { enemies: 8, weapons: 9, effects: 10, heartbeat: 18, impacts: 19, hush: 20 }

export const roomSize = 3
export const cueLookaheadBars = 0.06

export const share = (from: number, to: number, value: number) => Math.min(1, Math.max(0, (value - from) / (to - from)))
export const crowding = ({ weaponCount, aggression, intensity }: MusicState) => Math.min(1, share(1, 5, weaponCount) * 0.6 + aggression * 0.25 + intensity * 0.25)
