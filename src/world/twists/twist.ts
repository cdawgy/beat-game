import type { CoilsState } from '../coils/state'
import type { EchoState } from '../echo/state'
import type { FallingStarsState } from '../fallingStars/state'
import type { CarriedLightState } from '../carriedLight/state'
import type { Point } from '../maths'
import type { Player } from '../player'
import type { QuestTarget } from '../quests/questTargets'
import type { RealmMap } from '../realmMap'
import type { RunesState } from '../runes/state'
import type { Battle, BattleEvents, Enemy, EnemyRole } from '../state'
import type { TideState } from '../tide/state'
import type { ContrabandState } from './contraband/state'
import type { MusicalStatuesState } from './musicalStatues/state'
import type { SpotlightState } from './spotlight/state'
import type { RegrowthState } from './regrowth/state'
import type { RingDanceState } from './ringDance/state'
import type { NorthernGaleState } from './northernGale/state'

export type TwistState = { kind: 'none' } | CoilsState | EchoState | FallingStarsState | TideState | RunesState | CarriedLightState | MusicalStatuesState | ContrabandState | SpotlightState | RegrowthState | RingDanceState | NorthernGaleState

export type TwistMoment = { battle: Battle; map: RealmMap; player: Player; from: number; to: number; seconds: number; events: BattleEvents }

export type Twist = {
  begin: (battle: Battle, map: RealmMap) => TwistState
  advance: (moment: TwistMoment) => void
  paceAt?: (battle: Battle, point: Point) => number
  enemyPaceAt?: (battle: Battle, enemy: Enemy) => number
  push?: (battle: Battle, point: Point) => Point
  enemyPush?: (battle: Battle, enemy: Enemy) => Point | null
  spawnPressure?: (battle: Battle) => number
  spawnPoint?: (battle: Battle, player: Point) => Point | null
  ground?: (battle: Battle, map: RealmMap) => RealmMap
  damageTakenShare?: (battle: Battle, player: Point) => number
  damageShare?: (battle: Battle, enemy: Enemy) => number
  sting?: (battle: Battle) => number
  mayCall?: (battle: Battle, callBar: number) => boolean
  mayTouch?: (battle: Battle, enemy: Enemy) => boolean
  toll?: (battle: Battle) => number
  holdsStill?: (battle: Battle) => boolean
  dropSpot?: (battle: Battle, point: Point) => Point
  planMap?: (map: RealmMap) => RealmMap
  mostAtOnce?: (battle: Battle, role: EnemyRole) => number | null
  summonPoint?: (battle: Battle, boss: Point) => Point
  secondsBeforeResult?: (battle: Battle) => number
  silentBarsAfterVictory?: (battle: Battle) => number
  isTimeToFree?: (battle: Battle, player: Point) => boolean
  targets?: (battle: Battle, player: Point) => QuestTarget[]
  detour?: (battle: Battle, player: Point) => QuestTarget | null
  tally?: (battle: Battle) => string
  hint?: (battle: Battle) => string
  keepsHintInView?: true
  whenSlain?: (battle: Battle, enemy: Enemy, events: BattleEvents) => void
  whenHurt?: (battle: Battle, player: Point, events: BattleEvents, damage: number) => void
  waitOut?: (battle: Battle, bars: number) => void
}
