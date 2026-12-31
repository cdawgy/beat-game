import { isBoss, isMiniBoss } from '../../creatures'
import { mapOf, kindAt } from '../../mapOf'
import { distanceBetween, type Point } from '../../maths'
import { currentRealm } from '../../progress'
import type { Battle, Enemy, EnemyRole } from '../../state'
import { wading } from '../../walking'
import { isInLee } from './lee'
import { rulesOfRealm } from './realmRules'
import type { NorthernGaleState } from './state'
import { blowing } from './wind'

export const iceGain = 1.6
const fullPush = 5
const pushOf: Record<EnemyRole, number> = { swarmling: 8, drifter: 8, footman: 6, shooter: 5, charger: 4, crusher: 1.5 }
const miniBossPush = 1.5
const drifterOwnFlight = 4
const perchSpeed = 6
const perchReach = 20
const leeChecksPerSecond = 8

const isShelteredEnemy = (battle: Battle, state: NorthernGaleState, enemy: Enemy) => {
  const key = Math.floor(enemy.age * leeChecksPerSecond)
  const known = state.lees.get(enemy)
  if (known?.key === key) return known.inLee
  const inLee = isInLee(mapOf(battle), enemy.position, state.heading)
  if (known) Object.assign(known, { key, inLee })
  else state.lees.set(enemy, { key, inLee })
  return inLee
}

const nearestStone = (battle: Battle, from: Point) => {
  let best: Point | null = null
  let reach = perchReach
  for (const { position, radius } of mapOf(battle).obstacles) {
    const distance = distanceBetween(from, position)
    if (radius >= 1 && distance < reach) {
      best = position
      reach = distance
    }
  }
  return best
}

export const perchOf = (battle: Battle, state: NorthernGaleState, enemy: Enemy): Point | null => {
  if (enemy.kind !== 'drifter' || state.strength > 0 || state.isFighting || battle.quest.isComplete || isMiniBoss(enemy)) return null
  const key = Math.floor(Math.max(0, state.clock.time) / 32)
  const known = state.perches.get(enemy)
  if (known?.key === key) return known.spot
  const spot = nearestStone(battle, enemy.position)
  state.perches.set(enemy, { key, spot })
  return spot
}

export const windOnEnemy = (battle: Battle, state: NorthernGaleState, enemy: Enemy): Point | null => {
  if (isBoss(enemy) || enemy.dash || enemy.rootedUntilBar > battle.previousBar) return null
  const push = state.enemyPush
  const perch = perchOf(battle, state, enemy)
  if (perch) {
    const distance = distanceBetween(enemy.position, perch)
    const speed = distance > 0.6 ? perchSpeed / distance : 0
    push.x = (perch.x - enemy.position.x) * speed
    push.z = (perch.z - enemy.position.z) * speed
    return push
  }
  if (state.strength <= 0) return null
  const flies = enemy.kind === 'drifter'
  const role = enemy.kind as EnemyRole
  let speed = 0
  if (flies || !isShelteredEnemy(battle, state, enemy)) {
    const ice = !flies && kindAt(mapOf(battle), enemy.position) === 'shallowWater' ? iceGain : 1
    speed = (isMiniBoss(enemy) ? miniBossPush : pushOf[role]) * (rulesOfRealm(currentRealm(battle)).push / fullPush) * blowing(state) * ice
  }
  if (flies) speed += drifterOwnFlight
  push.x = state.heading.x * speed
  push.z = state.heading.z * speed
  return push
}

export const paceOfEnemy = (battle: Battle, state: NorthernGaleState, enemy: Enemy) => {
  if (enemy.kind === 'drifter') return state.strength > 0 || perchOf(battle, state, enemy) ? 0 : 1
  return !isBoss(enemy) && kindAt(mapOf(battle), enemy.position) === 'shallowWater' ? 1 / wading : 1
}
