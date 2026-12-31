import type { Color } from 'three'
import type { Placement } from '../../effects/instances'

const spot: Required<Placement> = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0, roll: 0, scaleX: 1, scaleY: 1, scaleZ: 1, colour: null as unknown as Color }

export const place = (x: number, y: number, z: number, yaw: number, scaleX: number, scaleY: number, scaleZ: number, colour: Color, pitch = 0, roll = 0) => {
  spot.x = x
  spot.y = y
  spot.z = z
  spot.yaw = yaw
  spot.pitch = pitch
  spot.roll = roll
  spot.scaleX = scaleX
  spot.scaleY = scaleY
  spot.scaleZ = scaleZ
  spot.colour = colour
  return spot
}
