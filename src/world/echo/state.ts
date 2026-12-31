import type { Point } from '../maths'
import type { Shape } from '../strikeShapes'
import type { Recording } from './recording'

export type Echo = Point & { delayBars: number; facing: number; isPresent: boolean; isSolid: boolean; fadeFrom: number | null; returnsAt: number }
export type BossCall = { callBar: number; damage: number; from: Point; shapes: Shape[] }
export type StonePair = { stones: [Point, Point]; barsFilled: number; isFilling: boolean; barsStood: number; leadSide: number | null; leadUntil: number }

export type EchoState = {
  kind: 'echo'
  realmStart: number | null
  recording: Recording
  echoes: Echo[]
  pairs: StonePair[]
  bossCalls: BossCall[]
  heardBossBar: number
  isOnStone: boolean
  isEchoOnStone: boolean
  hasBurstByCell: boolean
}
