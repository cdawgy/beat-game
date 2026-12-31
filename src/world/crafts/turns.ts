import type { WeaponId } from '../arsenalTypes'
import type { Battle } from '../state'

const turnsTaken = new WeakMap<Battle, Partial<Record<WeaponId, number>>>()

export const takeTurn = (battle: Battle, weapon: WeaponId) => {
  const turns = turnsTaken.get(battle) ?? {}
  const turn = turns[weapon] ?? 0
  turnsTaken.set(battle, { ...turns, [weapon]: turn + 1 })
  return turn
}

export const sideOfTurn = (turn: number): 1 | -1 => (turn % 2 ? -1 : 1)

export const hasCrossed = (from: number, to: number, timesPerBar: number) => Math.floor(to * timesPerBar) > Math.floor(from * timesPerBar)
export const beatsPerBar = 4
