import type { Traits } from '../world/creatures'
import type { Groove } from '../world/grooves'
import type { Point } from '../world/maths'
import type { Beats } from '../world/realms/realm'
import type { Enemy } from '../world/state'
import type { Shape } from '../world/strikeShapes'

type Aim = (enemy: Enemy, player: Point) => Shape[]

export type Call = { follows: keyof Groove; rhythm: Beats; sound: 'charger' | 'shooter' | 'crusher' | 'drifter'; reach: number; strike: Aim; strikeAsMiniBoss?: Aim }
export type EnemyType = Traits & { title: string; description: string; packSize: number; chance: number; call?: Call }
export type Caller = EnemyType & { call: Call }
