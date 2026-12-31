import { CylinderGeometry, SphereGeometry } from 'three'
import type { Frame } from '../frame'
import { createDiscs } from './discs'
import type { EffectPart } from './effectPart'
import { joined, painted } from './geometry'
import { createInstances } from './instances'
import { glowing, solidMaterial } from './materials'

const capacity = 40
const haloColour = glowing('#3dff7a', 1)

const createFlaskGeometry = () =>
  joined(
    painted(new SphereGeometry(0.45, 8, 6), '#2bff6a', 1.3),
    painted(new CylinderGeometry(0.15, 0.18, 0.4, 7).translate(0, 0.55, 0), '#c8ffe0'),
    painted(new CylinderGeometry(0.19, 0.19, 0.16, 7).translate(0, 0.82, 0), '#8a5a30'),
  )

export const createPotions = (): EffectPart => {
  const flasks = createInstances(createFlaskGeometry(), solidMaterial(), capacity)
  const halos = createDiscs(capacity)
  let clock = 0

  return {
    objects: [flasks.mesh, halos.mesh],
    update({ battle, beatPulse, seconds }: Frame) {
      clock += seconds
      flasks.begin()
      halos.begin()
      for (const { kind, position } of battle.pickups) {
        if (kind !== 'potion') continue
        const { x, z } = position
        flasks.add({ x, y: 0.8 + Math.sin(clock * 3 + x) * 0.15 + beatPulse * 0.2, z, yaw: clock * 2, roll: 0.3, scaleX: 1.1 })
        halos.add({ x, z, y: 0.2, radius: 0.9 + beatPulse * 0.25, colour: haloColour, edgeAlpha: 0.6, fillAlpha: 0.15, edgeWidth: 0.25 })
      }
      flasks.commit()
      halos.commit()
    },
  }
}
