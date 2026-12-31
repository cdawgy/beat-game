import { Color, Group, MeshBasicMaterial, MeshLambertMaterial, OctahedronGeometry } from 'three'
import { currentSettings } from '../../../profile/profile'
import type { RingDanceState } from '../../../world/twists/ringDance/state'
import { createInstances } from '../../effects/instances'
import { combine, part, tube } from '../../creatures/parts'
import { block, spike } from '../../creatures/shapes'
import type { Frame } from '../../frame'

const rock = '#8f889f'
const rockPale = '#c4bfd2'
const dark = '#2a2438'
const pipsOut = 1.9
const white = new Color('#ffffff')
const dim = new Color('#565066')

const pillar = () => [
  part(tube(1.15, 1.15, 0.35, 6), dark, { at: [0, 0.17, 0] }),
  part(tube(0.72, 1, 2.7, 6), rock, { at: [0, 1.65, 0] }),
  part(tube(0.9, 0.78, 0.4, 6), rockPale, { at: [0, 3.15, 0] }),
  spike([0, 3.3, 0], [0, 4.1, 0], 0.55, rockPale, 1, 6),
  ...[-0.3, 0.3].map((x) => block([0.26, 0.1, 0.12], dark, [x, 2.45, 0.8])),
]

const silent = () => combine([...pillar(), block([1.75, 0.34, 0.5], dark, [0, 1.75, 0.68]), block([0.3, 0.55, 0.56], rockPale, [0, 1.75, 0.7])])
const singing = () => combine([...pillar(), part(tube(0.42, 0.42, 0.2, 8), '#fff2b0', { at: [0, 1.7, 0.86], turn: [Math.PI / 2, 0, 0], glow: 1.8 })])

export const createStones = () => {
  const material = new MeshLambertMaterial({ vertexColors: true, flatShading: true })
  const gagged = createInstances(silent(), material, 3)
  const awake = createInstances(singing(), material, 3)
  const marks = createInstances(new OctahedronGeometry(1), new MeshBasicMaterial(), 80)
  const every = [gagged, awake, marks]
  const lit = new Color()
  const body = { x: 0, y: 0, z: 0, scaleX: 1, scaleY: 1, scaleZ: 1 }
  const mark = { x: 0, y: 0, z: 0, yaw: 0, scaleX: 1, scaleY: 1, scaleZ: 1, colour: white }
  const put = (x: number, y: number, z: number, yaw: number, scaleX: number, scaleY: number, colour: Color) => {
    mark.x = x
    mark.y = y
    mark.z = z
    mark.yaw = yaw
    mark.scaleX = scaleX
    mark.scaleY = scaleY
    mark.scaleZ = scaleX
    mark.colour = colour
    marks.add(mark)
  }

  return {
    group: new Group().add(...every.map(({ mesh }) => mesh)),
    update({ palette, elapsed, beatPulse }: Frame, { stones, line }: RingDanceState) {
      const isCalm = currentSettings().reducedMotion
      lit.copy(palette[1]).lerp(white, 0.3)
      for (const each of every) each.begin()
      for (const { position, radius, need, isSinging } of stones) {
        const { x, z } = position
        const tall = 0.75 + radius * 0.16
        body.x = x
        body.z = z
        body.scaleX = radius
        body.scaleY = tall
        body.scaleZ = radius
        if (!isSinging) {
          gagged.add(body)
          for (let pip = 0; pip < need; pip++) {
            const angle = (pip / need) * Math.PI * 2
            const isMet = pip < line.length
            const size = isMet ? 0.34 : 0.24
            put(x + Math.sin(angle) * (radius + pipsOut), isMet ? 0.7 : 0.35, z + Math.cos(angle) * (radius + pipsOut), angle, size, size * 1.5, isMet ? lit : dim)
          }
          continue
        }
        body.scaleY = tall * (isCalm ? 1 : 1 + beatPulse * 0.08)
        awake.add(body)
        for (let note = 0; note < 7; note++) {
          const rise = isCalm ? note / 7 : (elapsed * 0.35 + note / 7) % 1
          const angle = note * 2.4
          const size = 0.24 * (1 - rise * 0.6)
          put(x + Math.sin(angle) * (radius + rise * 1.6), tall * 3 + rise * 3.5, z + Math.cos(angle) * (radius + rise * 1.6), elapsed + note, size, size, lit)
        }
      }
      for (const each of every) each.commit()
    },
  }
}
