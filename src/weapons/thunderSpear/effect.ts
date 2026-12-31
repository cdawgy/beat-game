import { ConeGeometry, CylinderGeometry, OctahedronGeometry } from 'three'
import type { CreateAttack } from '../../scene/effects/arsenal/kit'
import { between, flyersOf, happensThisFrame, madeBy, refill } from '../../scene/effects/arsenal/shared'
import { createSkyBolts } from '../../scene/effects/arsenal/skyBolts'
import { brightGold, tintsOf } from '../../scene/effects/arsenal/tints'
import { joined } from '../../scene/effects/geometry'
import { createInstances, yawTowards } from '../../scene/effects/instances'
import { glowMaterial } from '../../scene/effects/materials'
import type { Flyer } from '../../world/state'

const capacity = 24
const height = 1.35
const wakeLength = 8

const spearGeometry = () =>
  joined(
    new CylinderGeometry(0.07, 0.1, 3.4, 6).rotateX(Math.PI / 2).toNonIndexed(),
    new OctahedronGeometry(0.42).scale(0.85, 0.35, 2.4).translate(0, 0, 2.3),
    new OctahedronGeometry(0.3).scale(2.3, 0.3, 0.6).translate(0, 0, 1.45),
    new OctahedronGeometry(0.2).scale(0.8, 0.8, 1.6).translate(0, 0, -1.8),
  )

export const createThunderSpear: CreateAttack = (kit) => {
  const tints = tintsOf('thunderSpear')
  const spears = createInstances(spearGeometry(), glowMaterial(), capacity)
  const prows = createInstances(new ConeGeometry(0.75, 3.2, 10, 1, true).rotateX(Math.PI / 2).translate(0, 0, 1.7), glowMaterial(0.09), capacity)
  const skyBolts = createSkyBolts(kit)
  const layers = [spears, prows, ...skyBolts.layers]

  const crackle = ({ position, heading, isEvolved }: Flyer) => {
    const aside = between(-1, 1)
    kit.sparks.emit({ x: position.x + heading.z * aside * 0.5, y: height, z: position.z - heading.x * aside * 0.5, velocityX: heading.z * aside * 12 - heading.x * 4, velocityY: between(-1, 5), velocityZ: -heading.x * aside * 12 - heading.z * 4, life: between(0.15, 0.34), size: between(0.16, 0.36), gravity: 10, drag: 2, from: isEvolved && aside > 0 ? brightGold : tints.bright, to: tints.faint })
  }

  const draw = (spear: Flyer, seconds: number) => {
    const { position, heading, size, isEvolved, age } = spear
    const memory = kit.memoryOf(spear)
    if (memory.isNew) kit.flashLight.flash(position.x, position.z, tints.main)
    memory.isNew = false
    const yaw = yawTowards(heading)
    const scale = size * (isEvolved ? 1.15 : 1)
    const placement = { x: position.x, y: height, z: position.z, yaw, scaleX: scale }
    const wake = Math.min(wakeLength * scale, 1 + age * spear.speed)
    spears.add({ ...placement, roll: age * 14, colour: isEvolved ? brightGold : tints.bright })
    prows.add({ ...placement, scaleX: scale * (0.9 + Math.sin(age * 60) * 0.12), scaleZ: scale, colour: tints.main })
    kit.swaths.add({ pattern: 'bolt', x: position.x - (heading.x * wake) / 2, z: position.z - (heading.z * wake) / 2, y: height, yaw, width: 2.8 * scale, length: wake, colour: tints.main, trim: brightGold, strength: isEvolved ? 0.75 : 1, isGrand: isEvolved, clock: kit.clock + memory.seed })
    kit.trails.follow(spear, position.x, height, position.z, { width: scale * 0.9, colour: tints.soft })
    for (let spark = 0; spark < 3; spark++) if (happensThisFrame(40, seconds)) crackle(spear)
  }

  return {
    objects: layers.map((layer) => layer.mesh),
    react(events) {
      for (const { position, radius } of madeBy(events.blasts, 'thunderSpear')) {
        skyBolts.strike(position, radius)
        kit.flashLight.flash(position.x, position.z, tints.main)
        for (let spark = 0; spark < 9; spark++) kit.sparks.emit({ ...position, y: 0.4, velocityX: between(-9, 9), velocityY: between(4, 13), velocityZ: between(-9, 9), life: between(0.2, 0.45), size: between(0.18, 0.36), gravity: 24, drag: 1, from: spark % 2 ? brightGold : tints.bright, to: tints.faint })
      }
    },
    update: ({ battle, seconds }) =>
      refill(layers, () => {
        flyersOf(battle, 'thunderSpear').forEach((spear) => draw(spear, seconds))
        skyBolts.draw(seconds)
      }),
    clear: skyBolts.clear,
  }
}
