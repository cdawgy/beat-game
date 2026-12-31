import { BoxGeometry, CylinderGeometry } from 'three'
import { weapons } from '../../world/arsenal'
import { axePositions } from '../../world/weapons'
import type { Frame } from '../frame'
import { createDiscs } from './discs'
import type { EffectPart } from './effectPart'
import { joined, painted } from './geometry'
import { createInstances } from './instances'
import { glowing, solidMaterial } from './materials'
import { weaponStats } from '../../world/weaponStats'

const capacity = 24
const spinSpeed = 15
const colour = weapons.spiritAxes.colour
const glowColour = glowing(colour, 0.35)

const createAxeGeometry = () => {
  const handle = painted(new BoxGeometry(0.18, 0.18, 2), '#7a4a24')
  const blade = painted(new CylinderGeometry(0.75, 0.75, 0.14, 5, 1, false, 0, Math.PI), colour, 0.7).translate(0.1, 0, 0.65)
  const backBlade = painted(new CylinderGeometry(0.45, 0.45, 0.14, 4, 1, false, Math.PI, Math.PI), colour, 0.7).translate(-0.1, 0, 0.65)
  return joined(handle, blade, backBlade)
}

export const createSpiritAxes = (): EffectPart => {
  const axes = createInstances(createAxeGeometry(), solidMaterial(), capacity)
  const glows = createDiscs(capacity)
  let spin = 0
  let heldBar = 0

  return {
    objects: [axes.mesh, glows.mesh],
    update({ battle, player, barPosition, beatPulse, seconds }: Frame) {
      if (seconds > 0) heldBar = barPosition
      spin += seconds * spinSpeed
      axes.begin()
      glows.begin()
      const positions = axePositions(battle, player, heldBar)
      const size = positions.length ? weaponStats('spiritAxes', battle.loadout, battle.evolved).size : 1
      for (const { x, z } of positions) {
        axes.add({ x, y: 1.3, z, yaw: spin, scaleX: size })
        glows.add({ x, z, y: 1.15, radius: 1.3 * size, colour: glowColour, edgeAlpha: 0.12 + beatPulse * 0.2, fillAlpha: 0.04, edgeWidth: 0.25 })
      }
      axes.commit()
      glows.commit()
    },
  }
}
