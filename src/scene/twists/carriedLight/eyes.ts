import { BoxGeometry, Color, Euler, Vector3 } from 'three'
import { isBossKind } from '../../../world/creatures'
import { currentRealm } from '../../../world/progress'
import type { EnemyRole } from '../../../world/state'
import { creatureOf } from '../../creatures/catalogue'
import { sculpt, type Creature } from '../../creatures/creature'
import { createPose, poseEnemy } from '../../creatures/poses'
import { createInstances } from '../../effects/instances'
import { glowMaterial } from '../../effects/materials'
import type { Frame } from '../../frame'
import type { Lights } from './lights'

const capacity = 360
const furthestSeen = 60
const eyeGlows = [2.7, 2.3]
const frontDepth = 0.2
const unseenColour = '#ffd9a0'

type Eyes = { creature: Creature; spread: number; height: number; forward: number; colour: Color }

const findEyes = (creature: Creature): Eyes => {
  const geometry = sculpt(creature)
  const places = geometry.getAttribute('position')
  const colours = geometry.getAttribute('color')
  const tallness = geometry.boundingBox?.max.y ?? 1
  const strengthOf = (vertex: number) => Math.max(colours.getX(vertex), colours.getY(vertex), colours.getZ(vertex))
  const vertices = Array.from({ length: places.count }, (_, vertex) => vertex).filter((vertex) => places.getX(vertex) > 0.02)
  const glowing = eyeGlows.map((least) => vertices.filter((vertex) => strengthOf(vertex) > least)).find((found) => found.length) ?? []
  geometry.dispose()
  if (!glowing.length) return { creature, spread: 0.16, height: tallness * 0.72, forward: (geometry.boundingBox?.max.z ?? 0.5) * 0.7, colour: new Color(unseenColour).multiplyScalar(2) }
  const forward = glowing.reduce((most, vertex) => Math.max(most, places.getZ(vertex)), -Infinity)
  const front = glowing.filter((vertex) => places.getZ(vertex) > forward - frontDepth)
  const mean = (valueOf: (vertex: number) => number) => front.reduce((sum, vertex) => sum + valueOf(vertex), 0) / front.length
  return {
    creature,
    spread: mean((vertex) => places.getX(vertex)),
    height: mean((vertex) => places.getY(vertex)),
    forward: forward + 0.04,
    colour: new Color(mean((vertex) => colours.getX(vertex)), mean((vertex) => colours.getY(vertex)), mean((vertex) => colours.getZ(vertex))),
  }
}

export const createEyes = (lights: Lights) => {
  const material = glowMaterial()
  material.fog = false
  const eyes = createInstances(new BoxGeometry(0.15, 0.11, 0.08), material, capacity)
  const known = new Map<string, Eyes>()
  const pose = createPose()
  const turn = new Euler(0, 0, 0, 'YXZ')
  const point = new Vector3()
  const tint = new Color()

  const eyesOf = (realm: Parameters<typeof creatureOf>[0], role: EnemyRole) => {
    const key = `${realm}-${role}`
    const found = known.get(key) ?? findEyes(creatureOf(realm, role))
    known.set(key, found)
    return found
  }

  return {
    mesh: eyes.mesh,
    update({ battle, player, barPosition, elapsed }: Frame, depth: number) {
      const realm = currentRealm(battle).id
      eyes.begin()
      for (const enemy of battle.enemies) {
        const { kind, position } = enemy
        if (isBossKind(kind) || Math.abs(position.x - player.position.x) > furthestSeen || Math.abs(position.z - player.position.z) > furthestSeen) continue
        const hidden = depth * (1 - lights.brightnessAt(position.x, position.z))
        if (hidden < 0.1) continue
        const { creature, spread, height, forward, colour } = eyesOf(realm, kind)
        poseEnemy(pose, enemy, creature.gait, false, barPosition, elapsed)
        turn.set(pose.lean, pose.facing, pose.roll)
        tint.copy(colour).multiplyScalar(hidden)
        for (const side of [-1, 1]) {
          point.set(side * spread * pose.width, height * pose.height, forward * pose.length).applyEuler(turn)
          eyes.add({ x: pose.x + point.x, y: pose.y + point.y, z: pose.z + point.z, yaw: pose.facing, scaleX: pose.width, colour: tint })
        }
      }
      eyes.commit()
    },
  }
}
