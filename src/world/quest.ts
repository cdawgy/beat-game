import type { Point } from './maths'

export type QuestKind = 'thinTheHorde' | 'lightTheBeacons' | 'huntTheWardens' | 'guideTheWisp' | 'soundTheWarDrums' | 'climbTheStair' | 'twist'

export type Beacon = { position: Point; radius: number; charge: number; isLit: boolean; isBurning: boolean }
export type Wisp = { position: Point; health: number; fullHealth: number; isWaiting: boolean; restingPlaces: Point[]; nextPlace: number }
export type WarDrum = { position: Point; radius: number; order: number; isGlowing: boolean; secondsSinceStruck: number; circle: number; isSounded: boolean }
export type DrumCall = { circle: number; phase: 'calling' | 'answering'; startsAtBeat: number; notesAnswered: number; underfoot: number | null }

export type Quest = {
  kind: QuestKind
  stepsDone: number
  stepsNeeded: number
  progressInStep: number
  isComplete: boolean
  landmarksDone: boolean[]
  beacons: Beacon[]
  wisp: Wisp | null
  drums: WarDrum[]
  drumCall: DrumCall | null
}

export type QuestEntry = { realmName: string; story: string; objective: string; tally: string; hint: string; keepsHintInView?: true }
