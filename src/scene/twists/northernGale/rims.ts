import { BoxGeometry, MeshBasicMaterial } from 'three'
import type { Point } from '../../../world/maths'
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

  const around = ({ x, z }: Point, radius: number, ahead = 0, spread = Math.PI) => {
    const count = Math.max(spread < Math.PI ? 2 : 10, Math.ceil((spread * 2 * radius) / piece))
    const length = (spread * 2 * radius) / count
    for (let index = 0; index < count; index++) {
      const angle = ahead - spread + ((index + 0.5) / count) * spread * 2
      edge(x + Math.sin(angle) * (radius + width / 2), z + Math.cos(angle) * (radius + width / 2), angle + Math.PI / 2, length)
    }
  }

  const aroundArc = ({ centre, heading, width: reach, hollow = 0, spread = Math.PI, haven = centre }: Strike) => {
    const ahead = yawTowards(heading)
    around(centre, reach, ahead, spread)
    if (hollow > 0) around(haven, hollow - width, ahead, spread)
    if (spread >= Math.PI) return
    for (const yaw of [ahead - spread, ahead + spread]) {
      const middle = (hollow + reach) / 2
      edge(centre.x + Math.sin(yaw) * middle, centre.z + Math.cos(yaw) * middle, yaw, reach - hollow)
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
        if (strike.shape === 'circle') around(strike.centre, strike.width)
        else if (strike.shape === 'arc') aroundArc(strike)
        else along(strike)
      }
      pieces.commit()
    },
  }
}
