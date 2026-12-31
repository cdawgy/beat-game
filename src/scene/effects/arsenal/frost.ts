import { BackSide, GreaterDepth, IcosahedronGeometry, OctahedronGeometry } from 'three'
import { traits } from '../../../world/creatures'
import { facetShaded, joined } from '../geometry'
import { createInstances } from '../instances'
import { glowing, glowMaterial, solidMaterial } from '../materials'
import type { CreateAttack } from './kit'
import { refill } from './shared'

const capacity = 260
const eliteSize = 1.7
const thawSeconds = 0.4

const crystalGeometry = () =>
  facetShaded(
    joined(
      ...[0, 1, 2, 3, 4].map((crystal) => {
        const angle = (crystal / 5) * Math.PI * 2
        const tall = crystal % 2 ? 1.5 : 2.2
        return new OctahedronGeometry(0.26).scale(0.8, tall, 0.8).rotateX(0.45).translate(0, 0.2, 1.05).rotateY(angle)
      }),
    ),
  )

export const createFrost: CreateAttack = () => {
  const crystals = createInstances(crystalGeometry(), solidMaterial(), capacity)
  const shells = createInstances(new IcosahedronGeometry(1, 1), Object.assign(glowMaterial(0.42), { side: BackSide, depthFunc: GreaterDepth, fog: false }), capacity)
  const layers = [crystals, shells]
  const ice = glowing('#a5e4ff', 0.9)
  const chill = glowing('#4fb8ff', 1)

  return {
    objects: layers.map((layer) => layer.mesh),
    update: ({ battle }) =>
      refill(layers, () => {
        for (const enemy of battle.enemies) {
          if (enemy.slowedSecondsLeft <= 0) continue
          const { x, z } = enemy.position
          const size = traits[enemy.kind].radius * (enemy.isElite ? eliteSize : 1) * Math.min(1, enemy.slowedSecondsLeft / thawSeconds)
          crystals.add({ x, y: 0, z, yaw: x + z, scaleX: size, colour: ice })
          shells.add({ x, y: size * 1.7, z, yaw: enemy.facing, scaleX: size * 1.5, scaleY: size * 1.65, scaleZ: size * 1.5, colour: chill })
        }
      }),
  }
}
