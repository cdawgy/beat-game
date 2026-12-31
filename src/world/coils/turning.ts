import { clamp } from '../maths'
import type { CoilsState } from './state'

export const barsPerTurn = 16
export const barStopping = barsPerTurn - 1
export const barsOfDrop = 8
export const dropPace = 1.5
const barsToGetMoving = 0.25

export type Turning = { strength: number; way: 1 | -1; isStopping: boolean; isDrop: boolean; turnBar: number }

export const turningAt = ({ anchorBar }: CoilsState, bar: number): Turning => {
  const since = Math.max(0, bar - anchorBar)
  const turn = Math.floor(since / barsPerTurn)
  const within = since - turn * barsPerTurn
  const isStopping = within >= barStopping
  const way = turn % 2 === 0 ? 1 : -1
  return {
    strength: isStopping ? clamp(1 - (within - barStopping) / barsToGetMoving, 0, 1) : clamp(within / barsToGetMoving, 0, 1),
    way,
    isStopping,
    isDrop: way === -1 && within < barsOfDrop,
    turnBar: anchorBar + turn * barsPerTurn + barStopping,
  }
}
