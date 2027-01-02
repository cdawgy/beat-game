import { Color, Group, Object3D, type Material } from 'three'
import type { BossKind } from '../../../bosses/bossList'
import { currentSettings } from '../../../profile/profile'
import { traits } from '../../../world/creatures'
import type { Enemy } from '../../../world/state'
import type { Frame } from '../../frame'
import { groundHeight } from '../../terrain/ground'
import { bossLooks } from '../catalogue'
import type { Creature } from '../creature'
import { createPose, poseStriding, sizeOf } from '../poses'
import { createBlend, type Blend } from './blend'
import { createRiggedHerd, type RiggedHerd } from './riggedHerd'
import { root, type Rig } from './rig'
import { createShedding, type Shedding } from './shedding'
import { playAttack, playTurning } from './timeline'

const calmShare = 0.5
const turnsPerSecond = 9
const appearSeconds = 0.28
const farthestStep = 4

type Form = 'first' | 'twin' | 'risen'
type Troupe = { creature: Creature; rig: Rig; herd: RiggedHerd; blend: Blend }

const turnBetween = (from: number, to: number) => Math.atan2(Math.sin(to - from), Math.cos(to - from))

export const createRiggedBosses = (skinOf: (creature: Creature) => Material) => {
  const group = new Group()
  const troupes = new Map<string, Troupe>()
  const isSecond = new WeakMap<Enemy, boolean>()
  let twinsSeen = 0
  const facings = new WeakMap<Enemy, number>()
  const shedOf = new WeakMap<Enemy, Shedding>()
  const appearing = new WeakMap<Enemy, { x: number; z: number; age: number }>()
  const figure = new Object3D()
  figure.rotation.order = 'YXZ'
  const pose = createPose()

  const modelOf = (kind: BossKind, form: Form) => {
    const first = bossLooks[kind]
    return form === 'twin' ? first.twin : form === 'risen' ? first.risen?.look : first
  }

  const formOf = (boss: Enemy & { kind: BossKind }): Form => {
    const { twin, risen } = bossLooks[boss.kind]
    if (risen?.look.rig && boss.hasBroken) return 'risen'
    if (!twin?.rig) return 'first'
    if (!isSecond.has(boss)) isSecond.set(boss, twinsSeen++ % 2 === 1)
    return isSecond.get(boss) ? 'twin' : 'first'
  }

  const troupeOf = (kind: BossKind, form: Form) => {
    const creature = modelOf(kind, form)
    const rig = creature?.rig
    if (!creature || !rig) return undefined
    const key = `${kind}.${form}`
    const known = troupes.get(key)
    if (known) return known
    const herd = createRiggedHerd(creature, rig, skinOf(creature), traits[kind].mostAtOnce)
    const troupe = { creature, rig, herd, blend: createBlend([root, ...Object.keys(rig.joints), 'trunk']) }
    troupes.set(key, troupe)
    group.add(herd.group)
    return troupe
  }

  const turnToward = (boss: Enemy, wanted: number, seconds: number) => {
    const facing = facings.get(boss) ?? boss.facing
    const turned = facing + turnBetween(facing, wanted) * (1 - Math.exp(-turnsPerSecond * seconds))
    facings.set(boss, turned)
    return turned
  }

  const shedPieces = (boss: Enemy, { rig: { sheds }, herd }: Troupe, facing: number) => {
    if (!sheds || !boss.hasBroken) return undefined
    const known = shedOf.get(boss)
    if (known) return known
    const shedding = createShedding(groundHeight)
    for (const [name, { throw: thrown, spin, rests }] of Object.entries(sheds)) shedding.drop(name, herd.matrixOf(name), thrown, spin, facing, rests)
    shedOf.set(boss, shedding)
    return shedding
  }

  const shareShown = (boss: Enemy, seconds: number) => {
    const { x, z } = boss.position
    const before = appearing.get(boss) ?? { x, z, age: appearSeconds }
    const age = Math.hypot(before.x - x, before.z - z) > farthestStep ? 0 : before.age + seconds
    appearing.set(boss, { x, z, age })
    return Math.min(1, age / appearSeconds)
  }

  return {
    group,
    isRigged: (kind: BossKind) => Boolean(bossLooks[kind].rig),
    facingOf: (boss: Enemy) => facings.get(boss) ?? boss.facing,
    prepare: (kind: BossKind) => void (['first', 'twin', 'risen'] as const).forEach((form) => troupeOf(kind, form)),
    place(boss: Enemy & { kind: BossKind }, { barPosition, seconds }: Frame, tint: Color, flash: number) {
      const troupe = troupeOf(boss.kind, formOf(boss))
      if (!troupe) return
      const { creature, rig, herd, blend } = troupe
      const { reducedMotion, flashStrength } = currentSettings()
      const calm = reducedMotion ? calmShare : 1
      const beat = barPosition * 4
      const isTurned = Boolean(boss.hasBroken)
      blend.reset()
      const turning = playTurning(blend, rig, boss, barPosition, calm)
      const { engaged, facing, hop } = playAttack(blend, rig, boss, barPosition, calm, Math.max(0, 1 - turning))
      const striding = Math.max(0, 1 - engaged - turning)
      if (isTurned) blend.lay(rig.turned, 1)
      blend.lay(rig.stride?.(beat, isTurned), striding, calm)
      blend.lay(rig.sway?.(beat, isTurned), 1, calm)
      poseStriding(pose, boss, creature.gait, barPosition, striding, turnToward(boss, facing ?? boss.facing, seconds))
      const body = blend.of(root)
      const shown = rig.blinks ? shareShown(boss, seconds) : 1
      const shedding = shedPieces(boss, troupe, pose.facing)
      const size = sizeOf(boss)
      const sine = Math.sin(pose.facing)
      const cosine = Math.cos(pose.facing)
      const [sideways, up, ahead] = body.shift
      let x = pose.x + (ahead * sine + sideways * cosine) * size
      let z = pose.z + (ahead * cosine - sideways * sine) * size
      if (body.away) {
        x += (body.at[0] / body.away - x) * Math.min(1, body.away)
        z += (body.at[2] / body.away - z) * Math.min(1, body.away)
      }
      figure.position.set(x, groundHeight(x, z) + pose.y + (up + hop * calm) * size, z)
      figure.rotation.set(pose.lean + body.turn[0], pose.facing + body.turn[1], pose.roll + body.turn[2])
      figure.scale.set(pose.width * body.stretch[0] * shown, pose.height * body.stretch[1] * (1.6 - shown * 0.6), pose.length * body.stretch[2] * shown)
      figure.updateMatrix()
      herd.add(figure.matrix, blend, size, tint, flash, flashStrength, groundHeight, (name) => (shedding?.has(name) ? shedding.matrixOf(name, seconds, reducedMotion) : null))
    },
    begin: () => troupes.forEach(({ herd }) => herd.clear()),
    commit: () => troupes.forEach(({ herd }) => herd.commit()),
    free() {
      troupes.forEach(({ herd }) => {
        group.remove(herd.group)
        herd.dispose()
      })
      troupes.clear()
    },
  }
}
