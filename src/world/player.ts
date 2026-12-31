import { heroOf } from './heroes'
import { groundUnderPlayer } from './hovering'
import { easeToward, type Point } from './maths'
import { swiftnessGain } from './powers'
import { paceGain } from './relics'
import { holdPlayer } from './seals'
import type { Battle } from './state'
import { wadingPaceOf } from './seaLegs'
import { twistOf } from './twists/twistList'
import { walk, wayOut } from './walking'

export type Player = { position: Point; velocity: Point; facing: number; steering: number }

const topSpeed = 12
const responsiveness = 9
const turnRate = 12
const bodyRadius = 0.7
const still: Point = { x: 0, z: 0 }

export const createPlayer = (): Player => ({ position: { x: 0, z: 0 }, velocity: { x: 0, z: 0 }, facing: 0, steering: 0 })

const stopPressingInto = (velocity: Point, wall: Point | null) => {
  if (!wall) return
  const pressing = velocity.x * wall.x + velocity.z * wall.z
  if (pressing >= 0) return
  velocity.x -= wall.x * pressing
  velocity.z -= wall.z * pressing
}

export const movePlayer = (player: Player, battle: Battle, direction: Point, seconds: number) => {
  const { position, velocity } = player
  const map = groundUnderPlayer(battle)
  const twist = twistOf(battle)
  const push = twist?.push?.(battle, position) ?? still
  const speed = topSpeed * heroOf(battle).pace * battle.boosts.moveSpeed * paceGain(battle.loadout) * swiftnessGain(battle) * wadingPaceOf(battle, map, position) * (twist?.paceAt?.(battle, position) ?? 1)
  velocity.x = easeToward(velocity.x, direction.x * speed, responsiveness, seconds)
  velocity.z = easeToward(velocity.z, direction.z * speed, responsiveness, seconds)
  if (walk(map, position, (velocity.x + push.x) * seconds, (velocity.z + push.z) * seconds, bodyRadius)) stopPressingInto(velocity, wayOut(map, position))
  holdPlayer(battle, position, 1.4)
  player.steering = Math.hypot(direction.x, direction.z)
  if (Math.hypot(direction.x, direction.z) < 0.05) return
  const wantedFacing = Math.atan2(direction.x, direction.z)
  const turn = Math.atan2(Math.sin(wantedFacing - player.facing), Math.cos(wantedFacing - player.facing))
  player.facing += turn * (1 - Math.exp(-turnRate * seconds))
}
