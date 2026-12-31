import { isLastPathOpen } from './climb/climbClock'
import { mapOf } from './mapOf'
import type { Point } from './maths'
import type { Battle } from './state'

const corridorShoulder = 2

const holdAtCorridor = (battle: Battle, position: Point, margin: number) => {
  const { corridorEntrance, corridorWidth, arenaEntrance, climb } = mapOf(battle)
  const gate = isLastPathOpen(battle) ? arenaEntrance : corridorEntrance
  if (climb || Math.abs(position.x - gate.x) < corridorWidth / 2 + corridorShoulder) position.z = Math.max(position.z, gate.z + margin)
}

const holdInArena = (battle: Battle, position: Point, margin: number) => {
  position.z = Math.min(position.z, mapOf(battle).arenaEntrance.z - margin)
}

export const holdPlayer = (battle: Battle, position: Point, margin: number) => {
  if (battle.stage !== 'travelling') holdInArena(battle, position, margin)
  else if (!battle.quest.isComplete) holdAtCorridor(battle, position, margin)
}

export const holdEnemy = (battle: Battle, position: Point, margin: number) =>
  battle.stage === 'travelling' ? holdAtCorridor(battle, position, margin) : holdInArena(battle, position, margin)
