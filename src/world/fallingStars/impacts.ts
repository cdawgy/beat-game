import { isBoss, isMiniBoss } from '../creatures'
import { enemiesInCircle, strike } from '../combat'
import type { TwistMoment } from '../twists/twist'
import type { Enemy, Strike } from '../state'
import { addCrater } from './craters'
import type { FallingStarsState } from './state'
import { strikeShells } from './thrones'

const damageToCreatures = 108
const bossHealthShare = 0.02
const mostOfMiniBoss = 0.1
const starShove = 30

const hitCreature = (enemy: Enemy, star: Strike, { battle, events }: TwistMoment) => {
  const before = enemy.health
  strike(battle, enemy, star.centre, isBoss(enemy) ? enemy.fullHealth * bossHealthShare : damageToCreatures, starShove, events)
  if (!isMiniBoss(enemy)) return
  enemy.health = Math.max(enemy.health, before - enemy.fullHealth * mostOfMiniBoss)
  events.hits[events.hits.length - 1].damage = before - enemy.health
}

const land = (state: FallingStarsState, star: Strike, moment: TwistMoment) => {
  for (const enemy of enemiesInCircle(moment.battle, star.centre, star.width)) hitCreature(enemy, star, moment)
  addCrater(state, star.centre)
  moment.events.twist.push({ kind: 'starLanded', position: { ...star.centre } })
  strikeShells(state, star.centre, moment)
}

export const landStars = (state: FallingStarsState, moment: TwistMoment) => {
  const { battle, to } = moment
  if (!state.stars.length) return
  state.stars = state.stars.filter((star) => {
    if (!battle.strikes.includes(star)) return false
    if (to < star.hitBar) return true
    land(state, star, moment)
    return false
  })
}
