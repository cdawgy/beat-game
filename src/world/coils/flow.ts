import { heroOf } from '../heroes'
import { canHover } from '../hovering'
import { kindAt, mapOf } from '../mapOf'
import { clamp, distanceBetween, type Point } from '../maths'
import type { Battle, Enemy } from '../state'
import { traits } from '../creatures'
import { paceAt } from '../walking'
import { alongBandsAt, bandAt, sideOfBand } from './bands'
import { coilsOf, type CoilsState } from './state'
import { dropPace, turningAt } from './turning'

export const groundSpeed = 4
export const heldPace = 1.25
export const wheelBoundary = 13.5
const wheelHubReach = 6
const calmBeforeCorridor = 2
const calmFade = 6
const cellMargin = 1
const lookAhead = 2

const still: Point = { x: 0, z: 0 }

export const scaleUnder = (battle: Battle, point: Point) =>
  battle.quest.kind === 'twist' ? mapOf(battle).landmarks.findIndex(({ position, radius }) => distanceBetween(position, point) < radius) : -1

export const bandCarrying = (battle: Battle, point: Point) => {
  const scale = scaleUnder(battle, point)
  return bandAt(scale < 0 ? point : mapOf(battle).landmarks[scale].position)
}

export const heldBand = (battle: Battle, state: CoilsState) => (state.heldScale < 0 ? null : bandAt(mapOf(battle).landmarks[state.heldScale].position))

const wheelFlow = (battle: Battle, point: Point, speed: number): Point => {
  const { position } = mapOf(battle).arena
  const offsetX = point.x - position.x
  const offsetZ = point.z - position.z
  const distance = Math.hypot(offsetX, offsetZ) || 0.001
  const turn = (distance < wheelBoundary ? 1 : -1) * speed * Math.min(1, distance / wheelHubReach)
  return { x: (-offsetZ / distance) * turn, z: (offsetX / distance) * turn }
}

const bandFlow = (battle: Battle, state: CoilsState, point: Point, way: number, pace: number): Point => {
  const calm = clamp((point.z - mapOf(battle).corridorEntrance.z - calmBeforeCorridor) / calmFade, 0, 1)
  const cell = battle.captive?.cell
  if (!calm || (cell && distanceBetween(cell.centre, point) < cell.radius + cellMargin)) return still
  const band = bandCarrying(battle, point)
  const speed = groundSpeed * calm * way * sideOfBand(band) * (band === heldBand(battle, state) ? Math.max(pace, heldPace) : pace)
  const along = alongBandsAt(point.x)
  return { x: along.x * speed, z: along.z * speed }
}

export const flowAt = (battle: Battle, point: Point): Point => {
  const state = coilsOf(battle)
  if (!state || battle.stage === 'bossDefeated') return still
  const { strength, way, isDrop } = turningAt(state, battle.previousBar)
  if (!strength) return still
  const pace = isDrop ? dropPace : 1
  if (battle.stage === 'fightingBoss') return wheelFlow(battle, point, groundSpeed * strength * way * pace)
  const flow = bandFlow(battle, state, point, way, pace)
  return { x: flow.x * strength, z: flow.z * strength }
}

const slowedByWater = (battle: Battle, point: Point, share: number): Point => {
  const flow = flowAt(battle, point)
  const pace = share * paceAt(mapOf(battle), point)
  return { x: flow.x * pace, z: flow.z * pace }
}

export const pushOnPlayer = (battle: Battle, point: Point): Point => {
  const push = slowedByWater(battle, point, heroOf(battle).pace)
  const speed = Math.hypot(push.x, push.z)
  if (!speed || !canHover(battle)) return push
  const ahead = { x: point.x + (push.x / speed) * lookAhead, z: point.z + (push.z / speed) * lookAhead }
  return kindAt(mapOf(battle), ahead) === 'deepWater' ? still : push
}

export const pushOnEnemy = (battle: Battle, { kind, position, dash, rootedUntilBar }: Enemy): Point =>
  traits[kind].flies || dash || rootedUntilBar > battle.previousBar ? still : slowedByWater(battle, position, 1)
