import { clamp, easeToward } from './maths'
import type { Player } from './player'
import type { Battle, BattleEvents } from './state'

export type PlayStyle = { aggression: number; motion: number; flow: number; danger: number }

const topSpeed = 12
const secondsToFullFlow = 22
const killsPerSecondWhenFurious = 9
const worryingShare = 0.38

export const createPlayStyle = (): PlayStyle => ({ aggression: 0, motion: 0, flow: 0, danger: 0 })

export const observePlayStyle = (style: PlayStyle, battle: Battle, player: Player, events: BattleEvents | null, seconds: number) => {
  const furyNeeded = killsPerSecondWhenFurious * (1 + battle.realmIndex * 0.5)
  style.aggression = clamp(style.aggression * Math.exp(-seconds / 3) + (events?.deaths.length ?? 0) / (furyNeeded * 3), 0, 1)
  style.motion = easeToward(style.motion, clamp(Math.hypot(player.velocity.x, player.velocity.z) / topSpeed, 0, 1), 0.9, seconds)
  style.flow = easeToward(style.flow, clamp(battle.secondsSinceHurt / secondsToFullFlow, 0, 1), events?.damageTaken ? 30 : 1.5, seconds)
  style.danger = easeToward(style.danger, clamp(1 - battle.health / (battle.fullHealth * worryingShare), 0, 1) * (battle.outcome === 'undecided' ? 1 : 0), 2, seconds)
}
