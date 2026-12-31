import type { CreateAttack } from '../../scene/effects/arsenal/kit'
import { createMoments } from '../../scene/effects/arsenal/moments'
import { between, calmFor, madeBy } from '../../scene/effects/arsenal/shared'
import { brightGold, tintsOf } from '../../scene/effects/arsenal/tints'
import { yawTowards } from '../../scene/effects/instances'
import { glowing } from '../../scene/effects/materials'
import type { Sweep } from '../../world/state'

const beamSeconds = 0.36
const glowMargin = 2.6

export const createSunLance: CreateAttack = (kit) => {
  const tints = tintsOf('sunLance')
  const daylight = glowing('#ffe09a', 1.05)
  const beams = createMoments<Sweep>(24)
  const suns = createMoments<{ isEvolved: boolean; yaw: number }>(8)

  const scatterMotes = ({ from, heading, length, halfWidth, isEvolved }: Sweep) => {
    for (let mote = 0; mote < 20; mote++) {
      const along = Math.random() * length
      const across = between(-1, 1) * halfWidth
      kit.sparks.emit({ x: from.x + heading.x * along + heading.z * across, y: between(0.6, 1.6), z: from.z + heading.z * along - heading.x * across, velocityX: heading.z * across * 3, velocityY: between(1, 5), velocityZ: -heading.x * across * 3, life: between(0.3, 0.75), delay: Math.random() * 0.12, size: between(0.12, 0.34), drag: 2, from: isEvolved && mote % 2 ? brightGold : tints.bright, to: tints.faint })
    }
  }

  return {
    objects: [],
    react(events) {
      const lances = madeBy(events.sweeps, 'sunLance')
      for (const lance of lances) {
        beams.start(lance, beamSeconds)
        scatterMotes(lance)
      }
      if (!lances.length) return
      suns.start({ isEvolved: lances[0].isEvolved, yaw: yawTowards(lances[0].heading) }, beamSeconds * 1.4)
      kit.flashLight.flash(lances[0].from.x, lances[0].from.z, tints.main)
    },
    update({ player, seconds }) {
      beams.each(seconds, ({ from, heading, length, halfWidth, isEvolved }, spent) =>
        kit.swaths.add({ pattern: 'beam', x: from.x + (heading.x * length) / 2, z: from.z + (heading.z * length) / 2, y: 0.9, yaw: yawTowards(heading), width: halfWidth * 2 * glowMargin * Math.min(1, 0.35 + spent * 8), length, colour: tints.main, trim: brightGold, progress: spent, strength: calmFor(beams.countActive(), 1.6) * (1 - spent ** 4), isGrand: isEvolved, clock: kit.clock }),
      )
      suns.each(seconds, ({ isEvolved, yaw }, spent) =>
        kit.swaths.add({ pattern: 'sunwheel', ...player.position, y: 0.5, yaw, width: (isEvolved ? 8.5 : 5) * Math.min(1, 0.5 + spent * 3), colour: daylight, trim: brightGold, strength: 0.75 * (1 - spent) ** 1.3, isGrand: isEvolved, clock: spent * 1.2, detail: isEvolved ? 16 : 8 }),
      )
    },
    clear() {
      beams.clear()
      suns.clear()
    },
  }
}
