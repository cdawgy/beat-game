import { BoxGeometry, BufferAttribute, CylinderGeometry, DoubleSide } from 'three'
import type { Frame } from '../frame'
import { createDiscs } from './discs'
import type { EffectPart } from './effectPart'
import { joined, painted } from './geometry'
import { createInstances } from './instances'
import { glowing, glowMaterial, solidMaterial } from './materials'

const capacity = 8
const beamHeight = 24
const gold = glowing('#ffc62e', 1)
const paleLight = glowing('#cfe8ff', 1)
const lightBeamShare = 0.3
const lightCapacity = 12

export const createChestGeometry = () =>
  joined(
    painted(new BoxGeometry(1.5, 0.8, 1).translate(0, 0.4, 0), '#c98a12'),
    painted(new CylinderGeometry(0.5, 0.5, 1.5, 8, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).translate(0, 0.8, 0), '#ffc62e', 1.3),
    painted(new BoxGeometry(0.16, 1.34, 1.08).translate(-0.5, 0.67, 0), '#fff0a0', 1.6),
    painted(new BoxGeometry(0.16, 1.34, 1.08).translate(0.5, 0.67, 0), '#fff0a0', 1.6),
    painted(new BoxGeometry(0.3, 0.34, 0.12).translate(0, 0.8, 0.53), '#ffffff', 1.8),
  )

const createLightChestGeometry = () =>
  joined(
    painted(new BoxGeometry(0.86, 0.34, 0.56).translate(0, 0.17, 0), '#a8814e'),
    painted(new CylinderGeometry(0.28, 0.28, 0.86, 8, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).scale(1, 0.75, 1).translate(0, 0.38, 0), '#c9ab78'),
    painted(new BoxGeometry(0.9, 0.05, 0.6).translate(0, 0.36, 0), '#dfe9f5', 1.1),
    painted(new BoxGeometry(0.12, 0.16, 0.06).translate(0, 0.36, 0.31), '#ffffff', 1.3),
  )

const createBeamGeometry = () => {
  const geometry = new CylinderGeometry(0.28, 0.4, beamHeight, 12, 1, true).translate(0, beamHeight / 2, 0)
  const positions = geometry.getAttribute('position')
  const colours = new Float32Array(positions.count * 3)
  for (let vertex = 0; vertex < positions.count; vertex++) colours.fill((1 - positions.getY(vertex) / beamHeight) ** 0.7, vertex * 3, vertex * 3 + 3)
  return geometry.setAttribute('color', new BufferAttribute(colours, 3))
}

const createBeamMaterial = () => Object.assign(glowMaterial(0.45), { vertexColors: true, side: DoubleSide, fog: false })

export const createTreasureChests = (): EffectPart => {
  const chests = createInstances(createChestGeometry(), solidMaterial(), capacity)
  const lightChests = createInstances(createLightChestGeometry(), solidMaterial(), lightCapacity)
  const beams = createInstances(createBeamGeometry(), createBeamMaterial(), capacity + lightCapacity)
  const halos = createDiscs(capacity + lightCapacity)
  let clock = 0

  return {
    objects: [chests.mesh, lightChests.mesh, beams.mesh, halos.mesh],
    update({ battle, beatPulse, seconds }: Frame) {
      clock += seconds
      chests.begin()
      lightChests.begin()
      beams.begin()
      halos.begin()
      for (const { kind, position } of battle.pickups) {
        const { x, z } = position
        if (kind === 'lightChest') {
          lightChests.add({ x, y: 1.1 + Math.sin(clock * 2.2 + x) * 0.18 + beatPulse * 0.12, z, yaw: Math.sin(clock * 0.9) * 0.5, roll: Math.sin(clock * 1.7 + z) * 0.1, scaleX: 1.75 })
          beams.add({ x, y: 1.9, z, scaleX: 0.55, scaleY: lightBeamShare, scaleZ: 0.55, colour: paleLight })
          halos.add({ x, z, y: 0.2, radius: 1.4 + beatPulse * 0.25, colour: paleLight, edgeAlpha: 0.55, fillAlpha: 0.12, edgeWidth: 0.18 })
        }
        if (kind !== 'enhancement') continue
        chests.add({ x, y: 0.2 + beatPulse * 0.25, z, yaw: Math.sin(clock) * 0.3, scaleX: 1.2 + beatPulse * 0.1 })
        beams.add({ x, y: 1.8, z, scaleX: 1 + beatPulse * 0.35, scaleY: 1, scaleZ: 1 + beatPulse * 0.35, colour: gold })
        halos.add({ x, z, y: 0.24, radius: 2.4 + beatPulse * 0.6, colour: gold, edgeAlpha: 0.8, fillAlpha: 0.25, edgeWidth: 0.2 })
      }
      chests.commit()
      lightChests.commit()
      beams.commit()
      halos.commit()
    },
  }
}
