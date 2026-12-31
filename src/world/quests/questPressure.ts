import type { ClimbPhase } from '../climb/climbClock'
import { mapOf } from '../mapOf'
import type { Point } from '../maths'
import type { Battle } from '../state'
import { twistOf } from '../twists/twistList'

const calmBeforeCorridor = 3
const pressureOfClimb: Record<ClimbPhase, number> = { holding: 1.25, cracking: 1, falling: 0.5 }

export const hasSpawning = (battle: Battle, player: Point) => {
  if (battle.stage === 'fightingBoss') return true
  return battle.stage === 'travelling' && !(battle.quest.isComplete && player.z < mapOf(battle).corridorEntrance.z + calmBeforeCorridor)
}

const questPressure = ({ quest, climb }: Battle) => {
  if (quest.isComplete) return 0.45
  if (climb) return pressureOfClimb[climb.phase]
  if (quest.beacons.some(({ isBurning }) => isBurning)) return 1.2
  if (quest.drumCall) return 0.6
  return 1
}

export const spawnPressure = (battle: Battle) => questPressure(battle) * (twistOf(battle)?.spawnPressure?.(battle) ?? 1)
