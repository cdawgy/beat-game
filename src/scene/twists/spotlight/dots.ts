import { Color, MeshBasicMaterial, OctahedronGeometry } from 'three'
import type { Point } from '../../../world/maths'
import { createInstances } from '../../effects/instances'

const dots = 18
const capacity = dots * 3
const pale = new Color('#eef6ff')
const dark = new Color('#101634')

export const createDots = () => {
  const material = () => new MeshBasicMaterial({ transparent: true, depthTest: false, depthWrite: false })
  const beds = createInstances(new OctahedronGeometry(0.85).scale(1, 0.15, 1), material(), capacity)
  const marks = createInstances(new OctahedronGeometry(0.5), material(), capacity)
  beds.mesh.renderOrder = -1
  marks.mesh.renderOrder = 0

  return {
    meshes: [beds.mesh, marks.mesh],
    draw(rings: { position: Point; radius: number }[]) {
      beds.begin()
      marks.begin()
      for (const { position, radius } of rings) {
        for (let dot = 0; dot < dots; dot++) {
          const angle = (dot / dots) * Math.PI * 2
          const x = position.x + Math.sin(angle) * radius
          const z = position.z + Math.cos(angle) * radius
          beds.add({ x, y: 0.3, z, colour: dark })
          marks.add({ x, y: 0.6, z, colour: pale })
        }
      }
      beds.commit()
      marks.commit()
    },
    breathe(pulse: number) {
      marks.mesh.material.opacity = 0.8 + pulse * 0.2
    },
  }
}
