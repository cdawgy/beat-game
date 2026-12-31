import { raisePack } from '../../enemies'
import { mapOf } from '../../mapOf'
import type { Point } from '../../maths'
import { onward } from '../../strikeShapes'
import { spawnPointOutOfView } from '../../spawning'
import type { Battle, EnemyRole } from '../../state'
import type { NorthernGaleState } from './state'

const upwindCosine = 0.6
const packRoom = 230

const upwindOf = (state: NorthernGaleState, player: Point, point: Point) => {
  const x = point.x - player.x
  const z = point.z - player.z
  return -(x * state.heading.x + z * state.heading.z) > Math.hypot(x, z) * upwindCosine
}

export const fromUpwind = (battle: Battle, state: NorthernGaleState, player: Point): Point | null => {
  if (battle.stage === 'travelling') return spawnPointOutOfView(battle, player, (point) => upwindOf(state, player, point))
  const { position, radius } = mapOf(battle).arena
  const angle = Math.atan2(-state.heading.x, -state.heading.z) + (Math.random() - 0.5) * 1.4
  const point = onward(position, angle, radius - 3)
  return Math.hypot(point.x - player.x, point.z - player.z) > 14 ? point : null
}

export const sendPack = (battle: Battle, state: NorthernGaleState, player: Point, role: EnemyRole) => {
  if (battle.enemies.length >= packRoom) return
  const centre = fromUpwind(battle, state, player)
  if (centre) raisePack(battle, role, centre)
}
