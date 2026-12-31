import { AdditiveBlending, Color, MeshBasicMaterial, PlaneGeometry } from 'three'
import type { Wall } from '../../../world/twists/musicalStatues/walls'
import { currentRealm } from '../../../world/progress'
import { createInstances } from '../../effects/instances'
import type { Frame } from '../../frame'
import { tilesOf } from './tiles'

const capacity = 2400
const white = new Color('#ffffff')

export const createLines = () => {
  const material = new MeshBasicMaterial({ transparent: true, blending: AdditiveBlending, depthWrite: false })
  const strips = createInstances(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), material, capacity)
  strips.mesh.renderOrder = 6
  let shown: Wall[] | null = null

  const draw = (walls: Wall[], colour: Color) => {
    strips.begin()
    for (const wall of walls) {
      const isAlongX = wall.halfX > wall.halfZ
      tilesOf(wall).forEach(({ x, z, sizeX, sizeZ }) => {
        for (const side of [-1, 1]) {
          strips.add({ x: x + (isAlongX ? 0 : side * wall.halfX), y: 0.3, z: z + (isAlongX ? side * wall.halfZ : 0), scaleX: isAlongX ? sizeX * 0.7 : 0.35, scaleY: 1, scaleZ: isAlongX ? 0.35 : sizeZ * 0.7, colour })
        }
        strips.add({ x, y: 0.28, z, yaw: Math.PI / 4, scaleX: 0.8, scaleY: 1, scaleZ: 0.8, colour })
      })
    }
  }

  return {
    mesh: strips.mesh,
    update({ battle, beatPulse }: Frame, coming: Wall[] | null) {
      if (coming !== shown) {
        shown = coming
        draw(coming ?? [], new Color(currentRealm(battle).palette[1]).lerp(white, 0.55))
        strips.commit()
      }
      strips.mesh.visible = Boolean(coming)
      material.opacity = 0.6 + beatPulse * 0.4
    },
  }
}
