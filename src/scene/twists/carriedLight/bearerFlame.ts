import { Group } from 'three'
import type { CarriedLightState } from '../../../world/carriedLight/state'
import type { Frame } from '../../frame'
import { createGroundRing } from '../../quest/groundRing'
import { groundHeight } from '../../terrain/ground'
import { createFlame, flicker } from './pyreModels'

const beside = 1.1
const height = 2.6
const biteRing = 3.2

export const createBearerFlame = () => {
  const flame = createFlame()
  const warning = createGroundRing('#ff3b30', 0, 0, biteRing)
  const group = new Group().add(flame, warning.mesh)

  return {
    group,
    update({ player, elapsed, beatPulse, barPosition }: Frame, { flame: strength, biteAtBar }: CarriedLightState) {
      const { x, z } = player.position
      flame.position.set(x + beside, groundHeight(x, z) + height, z - 0.3)
      flicker(flame, strength > 0 ? 0.22 + strength * 0.55 : 0.12, elapsed, 0, beatPulse)
      warning.mesh.visible = biteAtBar !== null
      if (biteAtBar === null) return
      warning.mesh.position.set(x, warning.mesh.position.y, z)
      warning.uniforms.filled.value = Math.min(1, Math.max(0, 1 - (biteAtBar - barPosition)))
      warning.uniforms.brightness.value = 0.9 + beatPulse * 0.4
    },
  }
}
