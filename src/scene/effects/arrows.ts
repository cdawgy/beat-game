import { ConeGeometry, CylinderGeometry } from 'three'
import { weapons } from '../../world/arsenal'
import type { Frame } from '../frame'
import type { EffectPart } from './effectPart'
import { joined } from './geometry'
import { createInstances, yawTowards } from './instances'
import { glowing, glowMaterial } from './materials'

const capacity = 500
const height = 1.2
const arrowColour = glowing(weapons.elvenBow.colour, 1.3)
const trailColour = glowing(weapons.elvenBow.colour, 0.8)

export const createArrows = (): EffectPart => {
  const shaft = new CylinderGeometry(0.06, 0.06, 1.2, 5).rotateX(Math.PI / 2)
  const head = new ConeGeometry(0.2, 0.5, 5).rotateX(Math.PI / 2).translate(0, 0, 0.8)
  const arrows = createInstances(joined(shaft, head), glowMaterial(), capacity)
  const trails = createInstances(new ConeGeometry(0.16, 2.6, 5, 1, true).rotateX(-Math.PI / 2).translate(0, 0, -1.5), glowMaterial(0.5), capacity)

  return {
    objects: [arrows.mesh, trails.mesh],
    update({ battle }: Frame) {
      arrows.begin()
      trails.begin()
      for (const { position, heading, size } of battle.arrows) {
        const placement = { x: position.x, y: height, z: position.z, yaw: yawTowards(heading), scaleX: size }
        arrows.add({ ...placement, colour: arrowColour })
        trails.add({ ...placement, colour: trailColour })
      }
      arrows.commit()
      trails.commit()
    },
  }
}
