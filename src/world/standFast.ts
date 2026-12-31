import { heroOf } from './heroes'
import type { Point } from './maths'
import type { Battle } from './state'

const stillness = 0.8
const oneBeat = 0.25

export const countStillness = (battle: Battle, { x, z }: Point, bars: number) => {
  const isStill = Math.hypot(x, z) < stillness
  battle.barsStill = isStill ? battle.barsStill + bars : 0
  if (battle.barsStill >= oneBeat) battle.barsMoving = 0
  else if (!isStill) battle.barsMoving += bars
}

export const barsOfMomentum = (battle: Battle) => Math.min(Math.floor(battle.barsMoving), heroOf(battle).neverStill?.mostBars ?? 0)

export const momentumGain = (battle: Battle) => 1 + barsOfMomentum(battle) * (heroOf(battle).neverStill?.damagePerBar ?? 0)

export const isStandingFast = (battle: Battle) => {
  const { standFast } = heroOf(battle)
  return Boolean(standFast && battle.barsStill >= standFast.bars)
}

export const standFastShare = (battle: Battle) => (isStandingFast(battle) ? heroOf(battle).standFast!.damageShare : 1)
