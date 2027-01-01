import type { BossKind } from '../bosses/bossList'
import type { CallerRole, EnemyRole } from '../enemies/enemyList'
import type { Boosts } from '../profile/boosts'
import type { ItemId, Loadout, WeaponId } from './arsenal'
import type { Groove } from './grooves'
import type { HeroId } from './heroes'
import type { LevelId } from './levels'
import type { Point } from './maths'
import type { Breakable } from './breakables'
import type { Captive } from './captive'
import type { Climb } from './climb/climbClock'
import type { ComingBlast, PowerId, PowersLeft } from './powers'
import type { Quest } from './quest'
import type { Rhythms } from './rhythm'
import type { AidsLeft, RunAids } from './runAids'
import type { Shape } from './strikeShapes'
import type { TwistMood } from './twists/phraseClock'
import type { TwistState } from './twists/twist'

export type { BossKind, CallerRole, EnemyRole }
export type EnemyKind = EnemyRole | BossKind

export type Enemy = {
  kind: EnemyKind
  isElite: boolean
  isWarden: boolean
  title?: string
  isBelowHalf?: boolean
  home: Point | null
  position: Point
  push: Point
  facing: number
  health: number
  fullHealth: number
  age: number
  secondsFlashing: number
  rootedUntilBar: number
  dash: { heading: Point; distanceLeft: number; speed: number; width: number } | null
  burnPerSecond: number
  burnSecondsLeft: number
  isPoisoned: boolean
  axeReadyAtBar: number
  slowedShare: number
  slowedSecondsLeft: number
  attack?: BossAttack
  ride?: RideStop[]
  isAloft?: boolean
  turnedAtBar?: number
  hasBroken?: boolean
}

export type BossAttack = { move: string; startBar: number; aim: number; target: Point; roll: number; count: number; notes: { callBar: number; aim: number; shapes: Shape[] }[]; unfinished?: BossAttack }
export type RideStop = { bar: number; point: Point }

export type Strike = {
  kind: EnemyKind | null
  shape: 'line' | 'circle' | 'arc'
  effect: 'dash' | 'beam' | 'slam' | 'leap' | 'shot'
  source: Enemy | null
  centre: Point
  heading: Point
  length: number
  width: number
  damage: number
  callBar: number
  hitBar: number
  hasLanded: boolean
  mark?: 'gold'
  hollow?: number
  spread?: number
  haven?: Point
  ride?: Point[]
}

export type EnemyShot = { position: Point; heading: Point; damage: number; secondsLeft: number }
export type Shockwave = { origin: Point; radius: number; reach: number; damage: number; startsAtBar: number; struck: Set<Enemy> }
export type Arrow = { position: Point; heading: Point; size: number; damage: number; hitsLeft: number; secondsLeft: number; struck: Set<Enemy> }
export type Flyer = {
  weapon: WeaponId
  isEvolved: boolean
  position: Point
  heading: Point
  speed: number
  size: number
  damage: number
  hitsLeft: number
  age: number
  secondsLeft: number
  target: Enemy | null
  isReturning: boolean
  struck: Set<Enemy>
}
export type Placed = {
  weapon: WeaponId
  isEvolved: boolean
  position: Point
  facing: number
  radius: number
  damage: number
  age: number
  secondsLeft: number
  startsAtBar: number
  hasTriggered: boolean
}
export type Echo = { weapon: WeaponId; bar: number; strength?: number }
export type HolyGround = { centre: Point; radius: number; secondsLeft: number }
export type Pickup = { kind: 'gem' | 'coin' | 'potion' | 'enhancement' | 'lightChest' | 'power'; position: Point; value: number; chaseSpeed: number; isChasing: boolean; power?: PowerId; droppedAtBar?: number }

export type SoundCue = { voice: string; bar: number; step: number; level?: number; isEvolved?: boolean; isLeading?: boolean }
export type Flame = { from: Point; heading: Point; length: number }
export type Bolt = { from: Point; to: Point }
export type Sweep = { weapon: WeaponId; isEvolved: boolean; from: Point; heading: Point; length: number; halfWidth: number; halfAngle: number; side: 1 | -1 }
export type Blast = { weapon: WeaponId; isEvolved: boolean; position: Point; radius: number }
export type DrumBeat = { kind: 'called' | 'struck' | 'missed'; order: number }
export type BattleEvents = {
  deaths: { position: Point; kind: EnemyKind }[]
  hits: { position: Point; damage: number; isCritical: boolean }[]
  landed: Strike[]
  flames: Flame[]
  bolts: Bolt[]
  sweeps: Sweep[]
  blasts: Blast[]
  hasDodged: boolean
  hasRisen: boolean
  cues: SoundCue[]
  damageTaken: number
  gemsCollected: number[]
  goldCollected: number
  hasDrunkPotion: boolean
  gateOpened: Point | null
  questStepDone: number | null
  questFinished: boolean
  drumBeats: DrumBeat[]
  bossArrived: BossKind | null
  bossFell: Point | null
  bossTurned: { kind: BossKind; position: Point } | null
  eliteArrived: CallerRole | null
  smashed: Point[]
  powersGained: PowerId[]
  blastCalledAtBar: number | null
  blastAt: Point | null
  wallBroken: Point | null
  captiveStirred: number | null
  heroFreed: HeroId | null
  heroNamed: HeroId | null
  hasEnteredRealm: boolean
  groundCracked: number | null
  groundFell: number | null
  playerFell: Point | null
  twist: { kind: string; position?: Point; value?: number }[]
  summitCracked: number | null
  carriedOff: Point | null
}

export type JourneyStage = 'travelling' | 'fightingBoss' | 'bossDefeated'

export type Battle = {
  seed: string
  hero: HeroId
  heroesFreed: HeroId[]
  captive: Captive | null
  hoverLeft: number
  barsStill: number
  barsMoving: number
  shaveLeft: number
  comfortReadyAtBar: number
  quest: Quest
  climb: Climb | null
  twist: TwistState | null
  mood: TwistMood | null
  levelId: LevelId
  realmIndex: number
  stage: JourneyStage
  slainInZone: number
  secondsInZone: number
  enemies: Enemy[]
  strikes: Strike[]
  enemyShots: EnemyShot[]
  shockwaves: Shockwave[]
  arrows: Arrow[]
  flyers: Flyer[]
  placed: Placed[]
  echoes: Echo[]
  attacksMade: Partial<Record<WeaponId, number>>
  souls: number
  hasRisen: boolean
  hasSeenFirstLight: boolean
  risesAtBar: number | null
  unlocked: ItemId[]
  holyGround: HolyGround[]
  pickups: Pickup[]
  breakables: Breakable[]
  smashed: number
  nextPowerAt: number
  powersLeft: PowersLeft
  blast: ComingBlast | null
  loadout: Loadout
  evolved: WeaponId[]
  axeAngle: number
  axeSurge: number
  boosts: Boosts
  health: number
  fullHealth: number
  gold: number
  slain: Record<string, number>
  itemsSeen: ItemId[]
  feats: string[]
  kills: number
  level: number
  experience: number
  levelUpsWaiting: number
  aids: RunAids
  aidsLeft: AidsLeft
  banished: ItemId[]
  enhancementsWaiting: number
  lightChestsWaiting: number
  nextEliteAt: number
  elitesSent: number
  secondsSurvived: number
  secondsProtected: number
  nextPotionAt: number
  secondsSinceHurt: number
  spawnsOwed: number
  groove: Groove
  rhythms: Rhythms
  previousBar: number
  outcome: 'undecided' | 'defeated' | 'victorious'
}

export const createEvents = (): BattleEvents => ({
  deaths: [], hits: [], landed: [], flames: [], bolts: [], sweeps: [], blasts: [], hasDodged: false, hasRisen: false, cues: [], damageTaken: 0, gemsCollected: [], goldCollected: 0, hasDrunkPotion: false, gateOpened: null, questStepDone: null, questFinished: false, drumBeats: [], bossArrived: null, bossFell: null, bossTurned: null, eliteArrived: null, smashed: [], powersGained: [], blastCalledAtBar: null, blastAt: null, wallBroken: null, captiveStirred: null, heroFreed: null, heroNamed: null, hasEnteredRealm: false, groundCracked: null, groundFell: null, playerFell: null, summitCracked: null, carriedOff: null, twist: [],
})
