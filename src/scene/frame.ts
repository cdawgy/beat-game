import type { Color, Group } from 'three'
import type { PlayStyle } from '../world/playStyle'
import type { Player } from '../world/player'
import type { Battle, BattleEvents } from '../world/state'

export type Frame = {
  battle: Battle
  player: Player
  barPosition: number
  beatPulse: number
  intensity: number
  progress: number
  style: PlayStyle
  palette: [Color, Color, Color]
  elapsed: number
  seconds: number
}

export type SceneLayer = { group: Group; update(frame: Frame): void }
export type ReactiveLayer = SceneLayer & { react(events: BattleEvents, frame: Frame): void }
