import type { Captive } from '../captive'
import type { HiddenCell } from '../hiddenCell'
import type { Point } from '../maths'
import type { Player } from '../player'
import type { Battle, BattleEvents, Enemy } from '../state'

export type LostPage = { position: Point; isFound: boolean }
export type Mask = { position: Point; blowsLeft: number }
export type TwinStone = { position: Point; barsHeld: number; isHeld: boolean }
export type JackBox = { position: Point; barsBeside: number }

export type RescueTask =
  | { kind: 'wait' }
  | { kind: 'casing'; blowsLeft: number }
  | { kind: 'pages'; pages: LostPage[]; carried: number; returned: number }
  | { kind: 'keeper'; keeper: Enemy | null; hasKey: boolean }
  | { kind: 'masks'; masks: Mask[] }
  | { kind: 'feast'; slain: number }
  | { kind: 'stones'; stones: TwinStone[]; underfoot: number; shadowOn: number }
  | { kind: 'boxes'; boxes: JackBox[]; rightBox: number; opened: number }

export type RescueMoment = { battle: Battle; captive: Captive; player: Player; from: number; to: number; isOnBeat: boolean; events: BattleEvents }

export type Rescue = {
  place: HiddenCell['place']
  begin?: (battle: Battle, cell: HiddenCell) => RescueTask
  advance: (moment: RescueMoment) => boolean
  whenAttacked?: (moment: Pick<RescueMoment, 'battle' | 'captive' | 'events'> & { player: Point; weapon: string }) => void
  whenSlain?: (captive: Captive, enemy: Enemy) => void
  tally?: (captive: Captive) => string
  ringReach?: number
  solidReach?: number
  workReach?: number
}
