import { wardRadius } from '../../weapons/sacredWard/rules'
import { weapons, weaponStats } from '../../world/arsenal'
import type { Frame } from '../frame'
import { createDiscs } from './discs'
import type { EffectPart } from './effectPart'
import { glowing } from './materials'

const capacity = 200
const wardColour = glowing(weapons.sacredWard.colour, 0.5)
const holyColour = glowing('#ffb52e', 0.45)
const hammerColour = glowing(weapons.runicHammer.colour, 0.42)
const holyFadeSeconds = 1

export const createPlayerGlows = (): EffectPart => {
  const discs = createDiscs(capacity)

  const drawWard = ({ battle, player, beatPulse }: Frame) => {
    if (!battle.loadout.sacredWard) return
    const radius = wardRadius * weaponStats('sacredWard', battle.loadout, battle.evolved).size
    const { x, z } = player.position
    discs.add({ x, z, y: 0.2, radius, colour: wardColour, edgeAlpha: 0.45 + beatPulse * 0.45, fillAlpha: 0.06 + beatPulse * 0.06, edgeWidth: 0.12 })
    discs.add({ x, z, y: 0.21, radius: radius * (1 - beatPulse * 0.6), colour: wardColour, edgeAlpha: beatPulse * 0.3, fillAlpha: 0, edgeWidth: 0.1 })
  }

  const drawHolyGround = ({ battle, beatPulse }: Frame) => {
    for (const { centre, radius, secondsLeft } of battle.holyGround) {
      const strength = Math.min(1, secondsLeft / holyFadeSeconds)
      discs.add({ x: centre.x, z: centre.z, y: 0.16, radius, colour: holyColour, edgeAlpha: (0.4 + beatPulse * 0.3) * strength, fillAlpha: 0.12 * strength, edgeWidth: 0.18 })
    }
  }

  const drawShockwaves = ({ battle, barPosition }: Frame) => {
    for (const { origin, radius, reach, startsAtBar } of battle.shockwaves) {
      if (barPosition < startsAtBar) continue
      const spent = Math.min(1, radius / reach)
      discs.add({ x: origin.x, z: origin.z, y: 0.28, radius: Math.min(radius, reach), colour: hammerColour, edgeAlpha: 1 - spent * 0.6, fillAlpha: 0.08 * (1 - spent), edgeWidth: Math.max(0.08, 0.35 * (1 - spent)) })
    }
  }

  return {
    objects: [discs.mesh],
    update(frame: Frame) {
      discs.begin()
      drawWard(frame)
      drawHolyGround(frame)
      drawShockwaves(frame)
      discs.commit()
    },
  }
}
