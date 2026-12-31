import { Color, Object3D } from 'three'
import { breed, createHerd } from '../../scene/creatures/herd'
import type { Creature } from '../../scene/creatures/creature'
import { createEliteHalos } from '../../scene/creatures/eliteHalos'
import { flashOf, tintOf } from '../../scene/creatures/horde'
import { createPose, flashSeconds, poseEnemy } from '../../scene/creatures/poses'
import { createSkins } from '../../scene/creatures/skins'
import { traits } from '../../world/enemies'
import type { Enemy, EnemyKind } from '../../world/state'
import { exhibitOf, hitShare } from './frames'
import type { Exhibit, Tick } from './types'

const settledAge = 10

const enemyFrom = (kind: EnemyKind, tick: Tick): Enemy => {
  const { states, barPosition } = tick
  const hit = hitShare(tick)
  return {
    kind,
    isElite: states.elite,
    isWarden: false,
    home: null,
    position: { x: 0, z: 0 },
    push: { x: 0, z: -hit },
    facing: 0,
    health: 1,
    fullHealth: 1,
    age: settledAge,
    secondsFlashing: hit * flashSeconds,
    rootedUntilBar: states.windingUp ? barPosition + 1 - ((barPosition * 2) % 1) * 0.85 : 0,
    dash: states.dashing ? { heading: { x: 0, z: 1 }, distanceLeft: 1, speed: 1, width: 1 } : null,
    burnPerSecond: 0,
    burnSecondsLeft: 0, isPoisoned: false,
    axeReadyAtBar: 0, slowedShare: 0, slowedSecondsLeft: 0,
  }
}

export const createCreatureExhibit = (kind: EnemyKind, creature: Creature, isBoss: boolean): Exhibit => {
  const species = breed(creature, 1)
  const skins = createSkins()
  const herd = createHerd(species, creature.isGhostly ? skins.ghostly : skins.solid, 1)
  const halos = createEliteHalos()
  const figure = new Object3D()
  figure.rotation.order = 'YXZ'
  const pose = createPose()
  const tint = new Color()

  const update = (tick: Tick) => {
    const { states, barPosition, beatPulse, elapsed, isAnimating } = tick
    const enemy = enemyFrom(kind, tick)
    const isMoving = states.moving && isAnimating
    const gait = isMoving ? creature.gait : { ...creature.gait, height: 0 }
    poseEnemy(pose, enemy, gait, isBoss, isMoving ? barPosition : 0, elapsed)
    figure.position.set(pose.x, pose.y, pose.z)
    figure.rotation.set(pose.lean, pose.facing, pose.roll)
    figure.scale.set(pose.width, pose.height, pose.length)
    figure.updateMatrix()
    skins.uniforms.wingLift.value = isAnimating ? Math.cos(barPosition * 4 * Math.PI * 2) * 0.3 : 0
    skins.uniforms.shine.value = 0.45 + beatPulse * 0.45
    herd.clear()
    herd.add(figure.matrix, tint.copy(tintOf(enemy)), flashOf(enemy))
    herd.commit()
    halos.clear()
    if (states.elite && !isBoss) halos.add(0, 0, traits[kind].radius * 1.9, elapsed, beatPulse)
    halos.commit()
  }

  halos.mesh.userData.ignoreBounds = true
  return exhibitOf([herd.mesh, halos.mesh], update)
}
