import { Color, Group, MeshBasicMaterial, MeshLambertMaterial, TetrahedronGeometry } from 'three'
import { currentSettings } from '../../../profile/profile'
import type { ImpostorState } from '../../../world/twists/musicalStatues/objectives/impostor'
import { bothSides, combine, part, tube } from '../../creatures/parts'
import { block, limb, mirror, orb, spike } from '../../creatures/shapes'
import { createInstances } from '../../effects/instances'
import type { Frame } from '../../frame'
import { createGroundRing } from '../../quest/groundRing'
import { createLightColumn } from '../../quest/lightColumn'

const capacity = 6
const size = 1.5
const sparksEach = 8
const ringRadius = 9
const gowns = ['#7b4fd0', '#2f9e8c', '#c2476f', '#3f6fd6', '#b9852c']
const gold = new Color('#ffe27a')

const guestFigure = (gown: string) =>
  combine([
    part(tube(0.24, 0.85, 1.1, 7), gown, { at: [0, 0.55, 0] }),
    part(tube(0.87, 0.9, 0.1, 7), '#f2e6c8', { at: [0, 0.07, 0] }),
    part(tube(0.34, 0.22, 0.55, 6), gown, { at: [0, 1.32, 0] }),
    ...bothSides((side) => [limb(mirror(side, [0.3, 1.5, 0]), mirror(side, [0.85, 1.65, 0.2]), 0.11, 0.08, gown), orb(0.13, '#f2e6c8', mirror(side, [0.92, 1.7, 0.22]))]),
    orb(0.33, '#2b1f3c', [0, 1.88, -0.04]),
    block([0.62, 0.5, 0.14], '#fff6e0', [0, 1.9, 0.3], [0, 0, 0], 1.25),
    ...bothSides((side) => [block([0.16, 0.09, 0.05], '#1a1026', mirror(side, [0.15, 1.95, 0.39]))]),
    ...[-0.28, 0, 0.28].map((x) => spike([x * 0.6, 2.1, 0], [x * 1.9, 2.75 - Math.abs(x) * 0.6, -0.15], 0.13, gown, 1.3)),
  ])

export const createMaskedGuests = () => {
  const material = new MeshLambertMaterial({ vertexColors: true, flatShading: true })
  const figures = gowns.map((gown) => createInstances(guestFigure(gown), material, capacity))
  const sparks = createInstances(new TetrahedronGeometry(0.22), new MeshBasicMaterial(), sparksEach)
  const ring = createGroundRing('#c79bff', 0, 0, ringRadius)
  const column = createLightColumn('#c79bff', 1.2, 30)
  const group = new Group().add(...figures.map(({ mesh }) => mesh), sparks.mesh, ring.mesh, column.mesh)

  return {
    group,
    update({ barPosition, beatPulse, elapsed }: Frame, troupe: ImpostorState | null, isHushed: boolean) {
      figures.forEach((figure) => figure.begin())
      sparks.begin()
      ring.mesh.visible = Boolean(troupe)
      column.shine(troupe && !troupe.isNear ? 0.5 + beatPulse * 0.15 : 0)
      if (troupe) {
        const { place, guests, impostor, isRevealed, isMarked } = troupe
        ring.mesh.position.set(place.x, 0.3, place.z)
        ring.uniforms.brightness.value = 0.7 + beatPulse * 0.3
        column.mesh.position.set(place.x, 0, place.z)
        const isCalm = currentSettings().reducedMotion
        const beats = barPosition * 4
        guests.forEach(({ position: { x, z }, angle, hasLeft }, index) => {
          if (hasLeft) return
          const isOdd = isRevealed && index === impostor
          const isMoving = !isHushed || isOdd
          const sway = isMoving ? Math.sin(beats * Math.PI + (isHushed ? 0 : index)) : 0
          const hop = isMoving && !isCalm ? Math.abs(Math.sin(beats * Math.PI)) * (isHushed ? 1.1 : 0.35) : 0
          const spin = isHushed && isOdd ? beats * Math.PI * (isCalm ? 0.5 : 1) : sway * 0.35
          figures[index % figures.length].add({ x, y: hop, z, yaw: angle + Math.PI + spin, roll: isHushed && isOdd ? 0 : sway * 0.12, scaleX: size })
          if (!isOdd || !(isHushed || isMarked)) return
          for (let spark = 0; spark < sparksEach; spark++) {
            const turn = (spark / sparksEach) * Math.PI * 2 + elapsed * 2
            sparks.add({ x: x + Math.sin(turn) * 1.9, y: 1.4 + hop + Math.sin(turn * 2) * 0.8, z: z + Math.cos(turn) * 1.9, yaw: turn, scaleX: 1 + beatPulse * 0.5, colour: gold })
          }
        })
      }
      figures.forEach((figure) => figure.commit())
      sparks.commit()
    },
  }
}
