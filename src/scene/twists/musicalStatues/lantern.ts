import { AdditiveBlending, BoxGeometry, Color, CylinderGeometry, Group, Mesh, MeshBasicMaterial, TorusGeometry } from 'three'
import type { Point } from '../../../world/maths'
import { currentRealm } from '../../../world/progress'
import { currentSettings } from '../../../profile/profile'
import type { Frame } from '../../frame'
import { createLightColumn } from '../../quest/lightColumn'
import { groundHeight } from '../../terrain/ground'
import { createInstances } from '../../effects/instances'

const hangsAt = 6
const reach = 21
const armSteps = 3
const armStep = 2.6

export const createLantern = () => {
  const glow = new MeshBasicMaterial({ color: '#ffd76a' })
  const frame = new MeshBasicMaterial({ color: '#8a6a2c' })
  const body = new Group().add(
    new Mesh(new CylinderGeometry(1.3, 1.3, 2.2, 6), glow),
    new Mesh(new CylinderGeometry(0.3, 1.7, 0.9, 6).translate(0, 1.5, 0), frame),
    new Mesh(new CylinderGeometry(1.7, 0.6, 0.5, 6).translate(0, -1.35, 0), frame),
    new Mesh(new TorusGeometry(0.6, 0.14, 4, 6).translate(0, 2.4, 0), frame),
  )
  body.position.y = hangsAt
  const column = createLightColumn('#ffd76a', 1.6, 34)
  const post = new Group().add(body, column.mesh)
  const marks = createInstances(new BoxGeometry(1, 0.1, 1), new MeshBasicMaterial({ transparent: true, opacity: 0.85, blending: AdditiveBlending, depthWrite: false }), armSteps * 8)
  const group = new Group().add(post, marks.mesh)
  let shown: Point | null = null

  const markCorners = ({ x, z }: Point, colour: Color) => {
    marks.begin()
    for (const [east, south] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      for (let step = 0; step < armSteps; step++) {
        marks.add({ x: x + east * (reach - step * armStep), y: 0.3, z: z + south * reach, scaleX: 2, scaleY: 1, scaleZ: 0.6, colour })
        marks.add({ x: x + east * reach, y: 0.3, z: z + south * (reach - step * armStep), scaleX: 0.6, scaleY: 1, scaleZ: 2, colour })
      }
    }
  }

  return {
    group,
    update({ battle, elapsed, beatPulse }: Frame, hall: Point | null) {
      if (hall !== shown) {
        shown = hall
        if (hall) {
          post.position.set(hall.x, groundHeight(hall.x, hall.z), hall.z)
          glow.color.set(currentRealm(battle).palette[0])
          markCorners(hall, glow.color)
          marks.commit()
        }
      }
      group.visible = Boolean(hall)
      marks.mesh.visible = true
      const isCalm = currentSettings().reducedMotion
      body.rotation.y = isCalm ? 0 : elapsed * 0.6
      body.scale.setScalar(1 + (isCalm ? 0 : beatPulse * 0.08))
      column.shine(0.45 + beatPulse * 0.15, glow.color)
    },
  }
}
