import type { RealmMap } from '../../realmMap'
import type { Battle } from '../../state'
import { rulesOfRealm } from './realmRules'
import { currentRealm } from '../../progress'
import type { RingDanceState } from './state'

export const sizeStones = (battle: Battle, { stones }: RingDanceState) => {
  const { needs, radii } = rulesOfRealm(currentRealm(battle))
  const step = Math.min(needs.length - 1, battle.quest.stepsDone)
  for (const stone of stones) if (!stone.isSinging) Object.assign(stone, { radius: radii[step], need: needs[step] })
}

export const groundWithStones = (battle: Battle, state: RingDanceState, base: RealmMap) => {
  if (!state.stones.length) return base
  const steps = battle.quest.stepsDone
  if (state.ground?.base !== base || state.ground.steps !== steps) {
    const bodies = state.stones.map(({ position, radius }) => ({ position, radius, isLarge: true, turn: 0 }))
    state.ground = { base, steps, map: { ...base, obstacles: [...base.obstacles, ...bodies] } }
  }
  return state.ground.map
}
