import { isBoss } from '../creatures'
import { distanceBetween, type Point } from '../maths'
import type { Battle, Enemy } from '../state'
import type { CarriedLightState, Pyre } from './state'

export const smallestLight = 6
export const widestLight = 20
export const pyreLight = 14

const litShare = 1.3
const darkShare = 0.7

export const isDueOnBarLine = (atBar: number, from: number, to: number) => to >= atBar && Math.floor(to) > Math.floor(from)

export const lightOf = (battle: Battle): CarriedLightState | null => (battle.twist?.kind === 'carriedLight' ? battle.twist : null)

export const radiusOfFlame = (flame: number) => smallestLight + (widestLight - smallestLight) * flame

export const isOfThisStage = ({ stage }: Battle, { kind }: Pyre) => (kind === 'arena') === (stage !== 'travelling')

export const burningPyres = (battle: Battle, state: CarriedLightState) => state.pyres.filter((pyre) => pyre.isLit && isOfThisStage(battle, pyre))

export const isInPyreLight = (battle: Battle, state: CarriedLightState, point: Point) =>
  state.pyres.some((pyre) => pyre.isLit && isOfThisStage(battle, pyre) && distanceBetween(point, pyre.position) < pyreLight)

export const isInLight = (battle: Battle, state: CarriedLightState, point: Point) =>
  distanceBetween(point, state.bearer) < radiusOfFlame(state.flame) || isInPyreLight(battle, state, point)

export const damageShareInLight = (battle: Battle, enemy: Enemy) => {
  const state = lightOf(battle)
  if (!state) return 1
  return isBoss(enemy) || isInLight(battle, state, enemy.position) ? litShare : darkShare
}
