import { ConeGeometry, SphereGeometry } from 'three'
import type { Frame } from '../frame'
import type { EffectPart } from './effectPart'
import { createInstances, yawTowards } from './instances'
import { glowing, glowMaterial } from './materials'

const capacity = 220
const height = 1
const coreColour = glowing('#ff3b30', 2.6)
const haloColour = glowing('#ff3b30', 1.2)

export const createEnemyShots = (): EffectPart => {
  const cores = createInstances(new SphereGeometry(0.27, 10, 8), glowMaterial(), capacity)
  const halos = createInstances(new SphereGeometry(0.5, 10, 8), glowMaterial(0.35), capacity)
  const trails = createInstances(new ConeGeometry(0.28, 1.8, 6, 1, true).rotateX(-Math.PI / 2).translate(0, 0, -0.9), glowMaterial(0.55), capacity)
  const layers = [cores, halos, trails]

  return {
    objects: layers.map((layer) => layer.mesh),
    update({ battle, beatPulse }: Frame) {
      layers.forEach((layer) => layer.begin())
      for (const { position, heading } of battle.enemyShots) {
        const { x, z } = position
        cores.add({ x, y: height, z, colour: coreColour })
        halos.add({ x, y: height, z, scaleX: 1 + beatPulse * 0.3, colour: haloColour })
        trails.add({ x, y: height, z, yaw: yawTowards(heading), scaleX: 1, colour: haloColour })
      }
      layers.forEach((layer) => layer.commit())
    },
  }
}
