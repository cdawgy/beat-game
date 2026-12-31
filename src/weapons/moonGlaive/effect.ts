import { CylinderGeometry, Shape, ShapeGeometry, TorusGeometry } from 'three'
import type { CreateAttack } from '../../scene/effects/arsenal/kit'
import { between, calmFor, createRoster, dimmed, flyersOf, refill } from '../../scene/effects/arsenal/shared'
import { brightGold, tintsOf } from '../../scene/effects/arsenal/tints'
import { joined } from '../../scene/effects/geometry'
import { createInstances } from '../../scene/effects/instances'
import { glowing, glowMaterial } from '../../scene/effects/materials'
import type { Flyer } from '../../world/state'

const capacity = 60
const spinSpeed = 19
const height = 1.25

const bladeGeometry = () => {
  const crescent = new Shape()
  crescent.moveTo(0.25, 0)
  crescent.quadraticCurveTo(0.7, 0.75, 0.1, 1.5)
  crescent.quadraticCurveTo(1.45, 0.95, 0.75, -0.1)
  crescent.closePath()
  return new ShapeGeometry(crescent, 7).rotateX(-Math.PI / 2)
}

const glaiveGeometry = () => joined(...[0, 1, 2].map((blade) => bladeGeometry().rotateY((blade * Math.PI * 2) / 3)))
const hubGeometry = () => joined(new TorusGeometry(0.34, 0.07, 4, 12).rotateX(Math.PI / 2), new CylinderGeometry(0.12, 0.12, 0.12, 6))

export const createMoonGlaive: CreateAttack = (kit) => {
  const tints = tintsOf('moonGlaive')
  const wake = glowing('#4fbfff', 0.75)
  const material = glowMaterial()
  material.side = 2
  const glaives = createInstances(glaiveGeometry(), material, capacity)
  const hubs = createInstances(hubGeometry(), glowMaterial(), capacity)
  const layers = [glaives, hubs]
  const roster = createRoster<Flyer>()

  const ringOut = ({ position, isEvolved }: Flyer) => {
    for (let shard = 0; shard < 12; shard++) {
      const angle = (shard / 12) * Math.PI * 2 + Math.random() * 0.3
      kit.sparks.emit({ ...position, y: height, velocityX: Math.sin(angle) * 13, velocityY: between(0, 3), velocityZ: Math.cos(angle) * 13, life: 0.26, size: between(0.18, 0.34), drag: 5, from: isEvolved && shard % 2 ? brightGold : tints.bright, to: tints.faint })
    }
    kit.flashLight.flash(position.x, position.z, tints.soft)
  }

  const draw = (glaive: Flyer, calm: number, beatPulse: number) => {
    const { position, size, isEvolved, struck, age } = glaive
    const memory = kit.memoryOf(glaive)
    if (struck.size > memory.strikes) ringOut(glaive)
    memory.strikes = struck.size
    const yaw = -age * spinSpeed + memory.seed * 6
    const scale = size * (isEvolved ? 0.85 : 0.9) * (1 + beatPulse * 0.12)
    glaives.add({ x: position.x, y: height, z: position.z, yaw, scaleX: scale, colour: dimmed(tints.main, calm) })
    hubs.add({ x: position.x, y: height + 0.05, z: position.z, yaw, scaleX: scale * (isEvolved ? 1.6 : 1), colour: dimmed(isEvolved ? brightGold : tints.main, calm) })
    kit.swaths.add({ pattern: 'crescent', ...position, y: height - 0.1, yaw: yaw * 1.3, width: scale * (isEvolved ? 4.6 : 3.7), colour: wake, trim: brightGold, progress: 0.66, strength: 0.7 * calm, isGrand: isEvolved, side: -1 })
    kit.trails.follow(glaive, position.x, height, position.z, { width: scale * 1.3, colour: dimmed(wake, calm) })
  }

  return {
    objects: layers.map((layer) => layer.mesh),
    update({ battle, beatPulse }) {
      const flying = flyersOf(battle, 'moonGlaive')
      roster.meet(flying, (glaive) => !glaive.isEvolved && ringOut(glaive))
      const calm = calmFor(flying.length, 2.5)
      refill(layers, () => flying.forEach((glaive) => draw(glaive, calm, beatPulse)))
    },
    clear: roster.clear,
  }
}
