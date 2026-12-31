import { heroOf } from './heroes'
import { clamp, type Point } from './maths'
import type { Battle, Strike } from './state'

const distanceTo = ({ shape, centre, heading, length, width }: Strike, { x, z }: Point) => {
  const offsetX = x - centre.x
  const offsetZ = z - centre.z
  if (shape === 'circle') return Math.hypot(offsetX, offsetZ) - width
  const along = offsetX * heading.x + offsetZ * heading.z
  const across = Math.abs(offsetX * heading.z - offsetZ * heading.x)
  return Math.hypot(along - clamp(along, 0, length), Math.max(0, across - width / 2))
}

export const isCloseShave = (battle: Battle, strike: Strike, player: Point) => {
  const { closeShave } = heroOf(battle)
  return closeShave !== undefined && distanceTo(strike, player) <= closeShave.reach
}

export const rewardShave = (battle: Battle) => {
  battle.shaveLeft = heroOf(battle).closeShave?.bars ?? 0
}

export const countShave = (battle: Battle, bars: number) => {
  battle.shaveLeft = Math.max(0, battle.shaveLeft - bars)
}

export const closeShaveGain = (battle: Battle) => (battle.shaveLeft > 0 ? (heroOf(battle).closeShave?.damageGain ?? 1) : 1)
