import { costToGoal } from '../../flowField'
import { mapOf, roomAt } from '../../mapOf'
import { distanceBetween, type Point } from '../../maths'
import { pursuitField } from '../../pursuit'
import type { Battle } from '../../state'
import { bearing, onward } from '../../strikeShapes'
import { isAwaited } from './cycle'
import { sackSize } from './sack'
import type { ContrabandState } from './state'

const closest = 24
const furthest = 34
const spread = 0.6
const longestDetour = 1.9
const attempts = 4

export const aheadOfPlayer = (battle: Battle, state: ContrabandState, player: Point): Point | null => {
  if (battle.stage !== 'travelling' || !state.sack || Math.random() > 0.3 + state.sack / (sackSize * 2)) return null
  const lamp = state.lamps.filter((each) => isAwaited(each, state.clock.bar)).sort((a, b) => distanceBetween(a.position, player) - distanceBetween(b.position, player))[0]
  if (!lamp || distanceBetween(lamp.position, player) < closest) return null
  const map = mapOf(battle)
  const field = pursuitField(battle, player)
  for (let attempt = 0; attempt < attempts; attempt++) {
    const distance = closest + Math.random() * (furthest - closest)
    const point = onward(player, bearing(player, lamp.position) + (Math.random() * 2 - 1) * spread, distance)
    if (point.z < map.corridorEntrance.z + 3 || roomAt(map, point) < 1.2) continue
    if (costToGoal(field, point) < distance * longestDetour) return point
  }
  return null
}
