import { livingBosses } from '../../creatures'
import { mapOf } from '../../mapOf'
import { distanceBetween, headingBetween, type Point } from '../../maths'
import type { MapObstacle, RealmMap } from '../../realmMap'
import type { TwistMoment } from '../twist'
import { endRide } from './ride'
import type { NorthernGaleState } from './state'

export const arenaStones = 5
const arenaStoneRadius = 1.6
const ringRadius = 14
const partsOfHealth = 6
const barsOfCracking = 1
const chestRoom = 0.8

export const arenaStone = ({ position }: RealmMap['arena'], index: number): Point => {
  const angle = ((index + 0.5) / arenaStones) * Math.PI * 2 + Math.PI / arenaStones
  return { x: position.x + Math.sin(angle) * ringRadius, z: position.z + Math.cos(angle) * ringRadius }
}

export const arenaObstacles = (map: RealmMap, count: number): MapObstacle[] =>
  Array.from({ length: count }, (_, index) => ({ position: arenaStone(map.arena, index), radius: arenaStoneRadius, isLarge: true, turn: index }))

export const clearOfStones = (map: RealmMap, { stones }: NorthernGaleState, point: Point): Point => {
  const inside = arenaObstacles(map, stones).find(({ position }) => distanceBetween(position, point) < arenaStoneRadius + chestRoom)
  if (!inside) return point
  const { x, z } = headingBetween(inside.position, map.arena.position)
  return { x: inside.position.x + x * (arenaStoneRadius + chestRoom), z: inside.position.z + z * (arenaStoneRadius + chestRoom) }
}

export const enterFight = (_: TwistMoment, state: NorthernGaleState) => {
  endRide(state)
  Object.assign(state, { isFighting: true, stones: arenaStones, boostUntil: 0, crackingUntil: 0, message: null, turnsDone: 0, isTurning: false })
}

export const breakStones = ({ battle, events, to }: TwistMoment, state: NorthernGaleState) => {
  const boss = livingBosses(battle)[0]
  if (!boss || boss.kind !== 'oldNorthWind') return
  const left = Math.max(0, arenaStones - Math.floor((1 - boss.health / boss.fullHealth) * partsOfHealth))
  if (state.crackingUntil) {
    if (state.clock.time < state.crackingUntil) return
    state.crackingUntil = 0
    state.stones -= 1
    events.twist.push({ kind: 'stoneBroke', position: arenaStone(mapOf(battle).arena, state.stones) })
    const beat = Math.ceil(to * 4) / 4
    events.cues.push({ voice: 'stoneBreaks', bar: beat, step: Math.round(beat * 16) % 16 })
  } else if (state.stones > left) {
    state.crackingUntil = state.clock.time + barsOfCracking
    events.twist.push({ kind: 'stoneCracks', position: arenaStone(mapOf(battle).arena, state.stones - 1) })
  }
}
