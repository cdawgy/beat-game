import { BoxGeometry, MeshBasicMaterial, type Color } from 'three'
import type { Lamp } from '../../../world/twists/contraband/state'
import { createInstances } from '../../effects/instances'

const count = 12
const innerShare = 0.45

export const createRays = () => {
  const rays = createInstances(new BoxGeometry(0.28, 0.08, 1), new MeshBasicMaterial({ transparent: true, opacity: 0.85, depthWrite: false }), count)

  return {
    mesh: rays.mesh,
    draw({ position, radius }: Lamp, colour: Color, lit: number, reach: number, turn: number) {
      const inner = radius * innerShare
      const length = Math.max(0.6, radius * reach - inner)
      rays.begin()
      for (let ray = 0; ray < Math.round(count * lit); ray++) {
        const angle = (ray / count) * Math.PI * 2 + turn
        const away = inner + length / 2
        rays.add({ x: position.x + Math.sin(angle) * away, y: 0.3, z: position.z + Math.cos(angle) * away, yaw: angle, scaleX: 1, scaleY: 1, scaleZ: length, colour })
      }
      rays.commit()
    },
  }
}
