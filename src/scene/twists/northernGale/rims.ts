import { BoxGeometry, MeshBasicMaterial } from 'three'
import type { Strike } from '../../../world/state'
import { createInstances, yawTowards } from '../../effects/instances'
import { ink } from './colours'
import { place } from './placing'

const capacity = 2000
const piece = 1.6
const width = 0.24
const height = 0.4

export const createRims = () => {
  const pieces = createInstances(new BoxGeometry(1, 1, 1), new MeshBasicMaterial(), capacity)

  const edge = (x: number, z: number, yaw: number, length: number) => void pieces.add(place(x, height, z, yaw, width, 0.06, length, ink))

  const around = ({ centre, width: radius }: Strike) => {
    const count = Math.max(10, Math.ceil((Math.PI * 2 * radius) / piece))
    const length = (Math.PI * 2 * radius) / count
    for (let index = 0; index < count; index++) {
      const angle = (index / count) * Math.PI * 2
      edge(centre.x + Math.sin(angle) * (radius + width / 2), centre.z + Math.cos(angle) * (radius + width / 2), angle + Math.PI / 2, length)
    }
  }

  const along = ({ centre, heading, length, width: across }: Strike) => {
    const count = Math.max(1, Math.ceil(length / (piece * 1.5)))
    const each = length / count
    const yaw = yawTowards(heading)
    const half = across / 2 + width / 2
    for (let index = 0; index < count; index++) {
      const far = (index + 0.5) * each
      const x = centre.x + heading.x * far
      const z = centre.z + heading.z * far
      edge(x + heading.z * half, z - heading.x * half, yaw, each)
      edge(x - heading.z * half, z + heading.x * half, yaw, each)
    }
    edge(centre.x + heading.x * length, centre.z + heading.z * length, yaw + Math.PI / 2, across)
  }

  return {
    mesh: pieces.mesh,
    update(strikes: Strike[]) {
      pieces.begin()
      for (const strike of strikes) {
        if (strike.hasLanded) continue
        if (strike.shape === 'circle') around(strike)
        else along(strike)
      }
      pieces.commit()
    },
  }
}
