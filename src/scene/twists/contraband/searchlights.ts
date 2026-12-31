import { CircleGeometry, Color, MeshBasicMaterial } from 'three'
import type { ContrabandState } from '../../../world/twists/contraband/state'
import { createInstances } from '../../effects/instances'
import type { Frame } from '../../frame'

const capacity = 9
const pale = new Color('#7fb8ff')

export const createSearchlights = () => {
  const lights = createInstances(new CircleGeometry(2.4, 6).rotateX(-Math.PI / 2), new MeshBasicMaterial({ transparent: true, opacity: 0.3, depthWrite: false }), capacity)

  return {
    mesh: lights.mesh,
    update({ elapsed }: Frame, { searchers }: ContrabandState) {
      lights.begin()
      for (const { health, position, facing } of searchers) {
        if (health > 0) lights.add({ x: position.x + Math.sin(facing) * 2, y: 0.25, z: position.z + Math.cos(facing) * 2, yaw: elapsed * 0.4, colour: pale })
      }
      lights.commit()
    },
  }
}
