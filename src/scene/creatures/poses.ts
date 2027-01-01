import { isLarge } from '../../world/creatures'
import type { Enemy } from '../../world/state'
import type { Gait } from './creature'

export type Pose = { x: number; y: number; z: number; facing: number; lean: number; roll: number; width: number; height: number; length: number }

export const createPose = (): Pose => ({ x: 0, y: 0, z: 0, facing: 0, lean: 0, roll: 0, width: 1, height: 1, length: 1 })

const airShare = 0.55
const growSeconds = 0.5
export const eliteScale = 1.7
export const wardenScaleOf = (enemy: Enemy) => (isLarge(enemy) ? 1.7 : 2.4)
export const flashSeconds = 0.11

const bounce = (pose: Pose, height: number, weight: number, phase: number) => {
  const isAirborne = phase < airShare
  const air = isAirborne ? Math.sin((phase / airShare) * Math.PI) : 0
  const impact = isAirborne ? 0 : Math.exp(-(phase - airShare) * 8)
  pose.y += air * height
  pose.height *= 1 + air * 0.18 - impact * 0.2 * weight
  pose.width *= 1 - air * 0.1 + impact * 0.14 * weight
  pose.length = pose.width
  pose.lean = air * 0.18
}

const strides: Record<Gait['style'], (pose: Pose, height: number, beat: number, phase: number) => void> = {
  hop: (pose, height, _, phase) => bounce(pose, height, 1, phase),
  stomp: (pose, height, _, phase) => bounce(pose, height, 1.3, phase),
  lumber: (pose, height, beat, phase) => {
    bounce(pose, height, 1.2, phase)
    pose.roll = Math.sin(beat * Math.PI) * 0.13
    pose.facing += Math.sin(beat * Math.PI) * 0.12
  },
  scuttle: (pose, height, beat) => {
    pose.y += Math.abs(Math.sin(beat * Math.PI * 4)) * height
    pose.facing += Math.sin(beat * Math.PI * 4) * 0.25
    pose.roll = Math.cos(beat * Math.PI * 4) * 0.14
  },
  gallop: (pose, height, _, phase) => {
    pose.y += Math.max(0, Math.sin(phase * Math.PI)) * height
    pose.lean = Math.cos(phase * Math.PI * 2) * -0.2
    pose.length *= 1 + Math.sin(phase * Math.PI) * 0.12
  },
  hover: (pose, height, beat) => {
    pose.y += height * Math.cos(beat * Math.PI)
    pose.roll = Math.sin(beat * Math.PI * 0.5) * 0.08
    pose.lean = 0.12 * (1 - (beat - Math.floor(beat))) ** 2
  },
  flutter: (pose, height, _, phase) => {
    pose.y += height * Math.cos(phase * Math.PI * 2)
    pose.lean = 0.1 * (1 - phase) ** 2
  },
}

const windUp = (pose: Pose, nearness: number, elapsed: number) => {
  pose.height *= 1 - nearness * 0.3
  pose.width *= 1 + nearness * 0.18
  pose.length = pose.width
  pose.x += Math.sin(elapsed * 61) * nearness * 0.18
  pose.z += Math.cos(elapsed * 53) * nearness * 0.18
  pose.lean = nearness * 0.2
}

const lunge = (pose: Pose) => {
  pose.length *= 1.45
  pose.width *= 0.85
  pose.height *= 0.8
  pose.lean = 0.2
}

const recoil = (pose: Pose, enemy: Enemy, share: number) => {
  const force = Math.hypot(enemy.push.x, enemy.push.z)
  pose.height *= 1 - share * 0.24
  pose.width *= 1 + share * 0.18
  pose.length *= 1 + share * 0.18
  if (force < 0.01) return
  const awayX = enemy.push.x / force
  const awayZ = enemy.push.z / force
  const sine = Math.sin(pose.facing)
  const cosine = Math.cos(pose.facing)
  pose.x += awayX * share * 0.4
  pose.z += awayZ * share * 0.4
  pose.lean += (awayX * sine + awayZ * cosine) * share * 0.35
  pose.roll -= (awayX * cosine - awayZ * sine) * share * 0.35
}

export const sizeOf = (enemy: Enemy) => Math.min(1, enemy.age / growSeconds)

export const poseStriding = (pose: Pose, enemy: Enemy, gait: Gait, barPosition: number, striding: number, facing: number) => {
  const size = sizeOf(enemy)
  const beat = barPosition * 4
  Object.assign(pose, { x: enemy.position.x, y: 0, z: enemy.position.z, facing: 0, lean: 0, roll: 0, width: 1, height: 1, length: 1 })
  strides[gait.style](pose, gait.height, beat, beat - Math.floor(beat))
  pose.y = ((gait.elevation ?? 0) + pose.y * striding) * size
  pose.facing = facing + pose.facing * striding
  pose.lean *= striding
  pose.roll *= striding
  pose.width = size * (1 + (pose.width - 1) * striding)
  pose.height = size * (1 + (pose.height - 1) * striding)
  pose.length = size * (1 + (pose.length - 1) * striding)
}

export const poseEnemy = (pose: Pose, enemy: Enemy, gait: Gait, isMighty: boolean, barPosition: number, elapsed: number) => {
  const size = Math.min(1, enemy.age / growSeconds) * (enemy.isElite ? eliteScale : 1) * (enemy.isWarden ? wardenScaleOf(enemy) : 1)
  const beat = barPosition * 4
  const elevation = (gait.elevation ?? 0) * size
  const barsUntilAttack = enemy.rootedUntilBar - barPosition
  pose.x = enemy.position.x
  pose.z = enemy.position.z
  pose.y = elevation
  pose.facing = enemy.facing
  pose.lean = pose.roll = 0
  pose.width = pose.height = pose.length = size
  if (enemy.dash) lunge(pose)
  else if (barsUntilAttack > 0) windUp(pose, Math.max(0.15, 1 - barsUntilAttack), elapsed)
  else strides[gait.style](pose, gait.height, beat, beat - Math.floor(beat))
  if (enemy.secondsFlashing > 0 && !isMighty) recoil(pose, enemy, Math.min(1, enemy.secondsFlashing / flashSeconds))
}
