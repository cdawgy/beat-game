import { createEnemy } from '../../creatures'
import { mapOf } from '../../mapOf'
import { distanceBetween } from '../../maths'
import { threatMinutes } from '../../progress'
import type { EnemyRole } from '../../state'
import { onward } from '../../strikeShapes'
import { keepOnLand } from '../../walking'
import type { TwistMoment } from '../twist'
import type { ContrabandState, Lamp } from './state'

const posts: EnemyRole[] = ['crusher', 'shooter', 'shooter']
const leftBehind = 54
const ring = 7

export const postSearchers = ({ battle, player }: TwistMoment, state: ContrabandState, lamp: Lamp) => {
  const forsaken = new Set(state.searchers.filter((enemy) => distanceBetween(enemy.position, player.position) > leftBehind))
  battle.enemies = battle.enemies.filter((enemy) => !forsaken.has(enemy))
  const turn = Math.random() * Math.PI * 2
  const searchers = posts.map((role, index) => {
    const position = onward(lamp.position, turn + (index / posts.length) * Math.PI * 2, ring)
    keepOnLand(mapOf(battle), position, 1)
    return { ...createEnemy(role, position, threatMinutes(battle)), home: { ...lamp.position } }
  })
  battle.enemies.push(...searchers)
  state.searchers = [...state.searchers.filter((enemy) => enemy.health > 0 && !forsaken.has(enemy)), ...searchers]
}
