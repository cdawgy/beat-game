import { Color, MeshBasicMaterial, TetrahedronGeometry } from 'three'
import type { Point } from '../../../world/maths'
import { createInstances } from '../../effects/instances'

const capacity = 72
const lifeSeconds = 0.6

export const createChips = () => {
  const chips = createInstances(new TetrahedronGeometry(0.3), new MeshBasicMaterial(), capacity)
  const pool = Array.from({ length: capacity }, () => ({ x: 0, z: 0, angle: 0, age: lifeSeconds, colour: new Color() }))
  let next = 0
  const spot = { x: 0, y: 0, z: 0, yaw: 0, scaleX: 1, colour: pool[0].colour }

  return {
    mesh: chips.mesh,
    burst({ x, z }: Point, count: number, colour: Color) {
      for (let chip = 0; chip < count; chip++) {
        const each = pool[next++ % capacity]
        Object.assign(each, { x, z, angle: (chip / count) * Math.PI * 2, age: 0 })
        each.colour.copy(colour)
      }
    },
    update(seconds: number, isCalm: boolean) {
      chips.begin()
      for (const each of pool) {
        if (each.age >= lifeSeconds) continue
        each.age += seconds
        const share = Math.min(1, each.age / lifeSeconds)
        const out = isCalm ? 0.8 : 0.3 + share * 2
        spot.x = each.x + Math.sin(each.angle) * out
        spot.y = 0.9 + Math.sin(share * Math.PI) * (isCalm ? 0 : 1.2)
        spot.z = each.z + Math.cos(each.angle) * out
        spot.yaw = each.angle + share * 5
        spot.scaleX = 1 - share * 0.8
        spot.colour = each.colour
        chips.add(spot)
      }
      chips.commit()
    },
  }
}
