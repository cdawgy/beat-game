import type { Traits } from '../world/creatures'
import type { EnemyRole } from '../world/state'
import type { Point } from '../world/maths'
import type { Phrase } from '../world/strikeShapes'

export type Boss = Traits & { description: string; phrases: [Phrase, ...Phrase[]]; belowHalf?: Phrase[]; guards?: { kind: EnemyRole; count: number }; summons?: { phrase: Phrase; kind: EnemyRole; at: (boss: Point, player: Point) => Point }[] }
