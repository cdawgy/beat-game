import type { Point } from '../../../maths'
import type { Player } from '../../../player'
import type { QuestTarget } from '../../../quests/questTargets'
import type { Battle, Enemy } from '../../../state'
import type { TwistMoment } from '../../twist'
import type { CrownsState } from './crowns'
import type { DanceFloorState } from './danceFloor'
import type { ImpostorState } from './impostor'
import type { LastSongState } from './lastSong'
import type { WaitersState } from './waiters'

export type ObjectiveState = CrownsState | DanceFloorState | ImpostorState | WaitersState | LastSongState
export type ObjectiveKind = ObjectiveState['kind']

export type MusicPart = 'dance' | 'lastCall' | 'hush'

export type Objective = {
  begin: (battle: Battle, player: Player) => ObjectiveState
  atNextSong?: (moment: TwistMoment) => void
  atHush?: (moment: TwistMoment, at: number) => void
  afterHush?: (moment: TwistMoment) => void
  advance?: (moment: TwistMoment) => void
  waitOut?: (battle: Battle, bars: number) => void
  enemyPace?: (battle: Battle, enemy: Enemy) => number
  enemyPush?: (battle: Battle, enemy: Enemy) => Point | null
  damageShare?: (battle: Battle, enemy: Enemy) => number
  targets: (battle: Battle) => QuestTarget[]
  tally: (battle: Battle) => string
  hint: (battle: Battle, music: MusicPart) => string
}

export const landmarkAt = (position: Point | null): QuestTarget[] => (position ? [{ position, kind: 'landmark' }] : [])
