import { CircleGeometry, Color, DoubleSide, Group, Mesh, MeshBasicMaterial, RingGeometry, Shape, ShapeGeometry, TorusGeometry } from 'three'
import { cameraBack, cameraHeight } from '../../cameraView'
import type { Frame } from '../../frame'
import { groundHeight } from '../../terrain/ground'
import type { MusicalStatuesState } from '../../../world/twists/musicalStatues/state'

const above = 3
const north = 6.5
const size = 0.7
const openBars = 0.08
const gold = new Color('#ffc23c')
const white = new Color('#ffffff')

const pale = (colour: string, opacity: number) => new MeshBasicMaterial({ color: colour, transparent: true, opacity, depthWrite: false, depthTest: false, side: DoubleSide })

const almond = () => {
  const shape = new Shape()
  shape.moveTo(-5, 0)
  shape.quadraticCurveTo(0, 3.6, 5, 0)
  shape.quadraticCurveTo(0, -3.6, -5, 0)
  return new ShapeGeometry(shape, 12)
}

const createEye = () => {
  const lids = pale('#e9f4ff', 0.45)
  const iris = pale('#9fd8ff', 0.75)
  const pupil = pale('#101830', 0.85)
  const lashes = [-3, -1.5, 0, 1.5, 3].map((x) => {
    const lash = new Mesh(new CircleGeometry(0.45, 3, Math.PI / 6), lids)
    lash.position.set(x, 2.5 - x * x * 0.1, 0)
    lash.scale.set(0.6, 1.8, 1)
    return lash
  })
  const parts = [new Mesh(almond(), lids), new Mesh(new CircleGeometry(1.5, 8), iris), new Mesh(new CircleGeometry(0.65, 8), pupil), ...lashes]
  parts.forEach((part, order) => (part.renderOrder = 20 + Math.min(order, 3)))
  const eye = new Group().add(...parts)
  eye.rotation.x = -Math.atan2(cameraHeight, cameraBack)
  return eye
}

const createRing = () => {
  const material = pale('#ffc23c', 0.95)
  const ring = new Group().add(
    new Mesh(new TorusGeometry(1.8, 0.16, 4, 24), material),
    ...[0, 1, 2, 3].map((quarter) => {
      const notch = new Mesh(new RingGeometry(2.1, 2.9, 3, 1, quarter * (Math.PI / 2) - 0.18, 0.36), material)
      return notch
    }),
  )
  ring.rotation.x = -Math.PI / 2
  ring.renderOrder = 19
  return { ring, material }
}

export const createWatch = () => {
  const eye = createEye()
  const { ring, material } = createRing()
  let openedAt = -1

  return {
    group: new Group().add(eye, ring),
    update({ player, barPosition, beatPulse }: Frame, { isHushed, isEyeOnlyWarning, hushStartBar }: MusicalStatuesState) {
      eye.visible = ring.visible = isHushed
      if (!isHushed) {
        openedAt = -1
        return
      }
      if (openedAt < 0) openedAt = barPosition
      const { x, z } = player.position
      const floor = groundHeight(x, z)
      const open = Math.min(1, (barPosition - openedAt) / openBars)
      const isGrace = barPosition - hushStartBar < 0.25
      eye.position.set(x, floor + above, z - north)
      eye.scale.set(size, size * open * (isEyeOnlyWarning ? 0.55 : 1), size)
      ring.position.set(x, floor + 0.35, z)
      ring.scale.setScalar(1 + beatPulse * 0.12)
      material.color.copy(isGrace ? gold : white)
    },
  }
}
