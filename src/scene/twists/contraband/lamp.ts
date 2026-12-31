import { AdditiveBlending, ConeGeometry, CylinderGeometry, Group, Mesh, MeshBasicMaterial, OctahedronGeometry, TorusGeometry, type Color } from 'three'
import { dyingBars, stageOf } from '../../../world/twists/contraband/cycle'
import type { Lamp } from '../../../world/twists/contraband/state'
import { currentSettings } from '../../../profile/profile'
import type { Frame } from '../../frame'
import { createLightColumn } from '../../quest/lightColumn'
import { groundHeight } from '../../terrain/ground'
import { createRays } from './rays'

const height = 5.2
const unlit = '#4a4658'

export const createLamp = () => {
  const iron = new MeshBasicMaterial({ color: '#2b2633' })
  const brass = new MeshBasicMaterial({ color: '#b8924a' })
  const glass = new MeshBasicMaterial({ color: unlit })
  const legs = [0, 1, 2].map((leg) => {
    const angle = (leg / 3) * Math.PI * 2
    const mesh = new Mesh(new CylinderGeometry(0.14, 0.2, height, 5), iron)
    mesh.position.set(Math.sin(angle) * 0.9, height / 2 - 0.2, Math.cos(angle) * 0.9)
    mesh.rotation.set(-Math.cos(angle) * 0.19, 0, Math.sin(angle) * 0.19)
    return mesh
  })
  const head = new Group().add(
    new Mesh(new OctahedronGeometry(0.85), glass),
    new Mesh(new ConeGeometry(1.15, 0.7, 6).translate(0, 1.15, 0), brass),
    new Mesh(new CylinderGeometry(0.75, 0.55, 0.3, 6).translate(0, -0.85, 0), brass),
  )
  head.position.y = height + 0.6
  const flameMaterial = new MeshBasicMaterial({ transparent: true, opacity: 0.85, blending: AdditiveBlending, depthWrite: false })
  const flame = new Mesh(new ConeGeometry(0.7, 2.6, 6).translate(0, 1.3, 0), flameMaterial)
  flame.position.y = height + 1.9
  const wheels = new Group().add(...[-1.25, 1.25].map((side) => new Mesh(new TorusGeometry(0.7, 0.18, 4, 8).rotateY(Math.PI / 2).translate(side, 0.75, 0), brass)))
  const column = createLightColumn('#ffffff', 1.3, 36)
  const stand = new Group().add(...legs, head, flame, wheels, column.mesh)
  const rays = createRays()

  return {
    group: new Group().add(stand, rays.mesh),
    update({ elapsed, beatPulse }: Frame, lamp: Lamp, bar: number, barThrough: number, colour: Color) {
      const stage = stageOf(lamp, bar)
      const isCalm = currentSettings().reducedMotion
      const { x, z } = lamp.position
      stand.position.set(x, groundHeight(x, z), z)
      wheels.visible = lamp.path.length > 1
      const growth = stage === 'called' ? Math.min(1, (bar - lamp.callBar + barThrough) / (lamp.burnBar - lamp.callBar)) : 0
      const notches = stage === 'dying' ? (dyingBars - (bar - lamp.outBar)) / dyingBars : 0
      const fire = stage === 'burning' ? 1 : stage === 'called' ? 0.15 + growth * 0.55 : notches * 0.6
      flame.visible = fire > 0
      flame.scale.set(0.35 + fire * 0.85, fire * (1 + (isCalm ? 0 : beatPulse * 0.25 + Math.sin(elapsed * 9) * 0.08)), 0.35 + fire * 0.85)
      flameMaterial.color.copy(colour)
      glass.color.set(unlit)
      if (fire > 0) glass.color.lerp(colour, Math.min(1, 0.3 + fire))
      column.shine(stage === 'burning' ? 0.55 + beatPulse * 0.15 : 0, colour)
      const lit = stage === 'burning' || stage === 'shown' || stage === 'called' ? 1 : notches
      const reach = stage === 'burning' ? 1 : stage === 'called' ? 0.45 + growth * 0.55 : 0.45
      rays.draw(lamp, colour, lit, reach, stage === 'burning' && !isCalm ? elapsed * 0.25 : 0)
    },
  }
}
