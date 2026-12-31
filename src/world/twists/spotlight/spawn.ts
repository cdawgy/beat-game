import { costToGoal } from '../../flowField'
import { mapOf, roomAt } from '../../mapOf'
import { distanceBetween, type Point } from '../../maths'
import { pursuitField } from '../../pursuit'
import type { Battle } from '../../state'
import { bearing, onward } from '../../strikeShapes'
import { isInView } from '../../view'
import { isResting, nearestLight } from './lights'
import type { SpotlightState } from './state'

const nearest = 24
const furthest = 50
const spread = 0.9
const tries = 12
const longestDetour = 1.9
const noSideWithin = 3

export const besideTheLight = (battle: Battle, state: SpotlightState, player: Point): Point | null => {
  if (battle.stage !== 'travelling' || isResting(battle)) return null
  const light = nearestLight(state.lights, player)
  if (!light || distanceBetween(light.position, player) < noSideWithin) return null
  const map = mapOf(battle)
  const field = pursuitField(battle, player)
  for (let attempt = 0; attempt < tries; attempt++) {
    const angle = bearing(player, light.position) + (Math.random() * 2 - 1) * spread
    let distance = nearest
    while (distance < furthest && isInView(player, onward(player, angle, distance), 2)) distance += 2
    const point = onward(player, angle, distance + Math.random() * 3)
    if (point.z < map.corridorEntrance.z + 3 || roomAt(map, point) < 1.2) continue
    if (costToGoal(field, point) < distanceBetween(point, player) * longestDetour) return point
  }
  return null
}
