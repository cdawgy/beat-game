import { Color } from 'three'
import type { CreateAttack } from '../../scene/effects/arsenal/kit'
import { createMoments } from '../../scene/effects/arsenal/moments'
import { between, calmFor, easeOut, madeBy, placedOf } from '../../scene/effects/arsenal/shared'
import { brightGold, gold, tintsOf } from '../../scene/effects/arsenal/tints'
import { yawTowards } from '../../scene/effects/instances'
import { glowing } from '../../scene/effects/materials'
import type { Sweep } from '../../world/state'

const cutSeconds = 0.26
const circleSeconds = 0.4
const ringFadeSeconds = 0.4
const eclipseShade = new Color('#0a0618')
const moonlight = glowing('#8f9fff', 0.95)

export const createMoonblade: CreateAttack = (kit) => {
  const tints = tintsOf('moonblade')
  const cuts = createMoments<Sweep>(12)

  const scatterGlints = ({ from, heading, length, halfAngle, side, isEvolved }: Sweep) => {
    const count = isEvolved ? 34 : 14
    for (let glint = 0; glint < count; glint++) {
      const share = (glint + Math.random()) / count
      const angle = yawTowards(heading) + (share * 2 - 1) * halfAngle * side
      const [outX, outZ] = [Math.sin(angle), Math.cos(angle)]
      const distance = length * between(0.8, 0.98)
      kit.sparks.emit({
        x: from.x + outX * distance, y: 1.1, z: from.z + outZ * distance,
        velocityX: outX * 5 + outZ * side * 9, velocityY: between(1, 4), velocityZ: outZ * 5 - outX * side * 9,
        life: between(0.2, 0.42), delay: share * 0.13, size: between(0.14, 0.32), drag: 4,
        from: isEvolved && glint % 3 === 0 ? brightGold : tints.bright, to: tints.faint,
      })
    }
  }

  return {
    objects: [],
    react(events) {
      for (const sweep of madeBy(events.sweeps, 'moonblade')) {
        cuts.start(sweep, sweep.isEvolved ? circleSeconds : cutSeconds)
        scatterGlints(sweep)
        kit.flashLight.flash(sweep.from.x + sweep.heading.x * 2, sweep.from.z + sweep.heading.z * 2, tints.soft)
      }
    },
    update({ battle, player, seconds, beatPulse }) {
      const rings = placedOf(battle, 'moonblade')
      const calm = calmFor(rings.length, 1)
      for (const { position, radius, secondsLeft, age, isEvolved } of rings) {
        const shown = calm * Math.min(1, secondsLeft / ringFadeSeconds, age * 6 + 0.1)
        kit.shades.add({ pattern: 'pool', ...position, y: 0.18, width: radius * 1.5, colour: eclipseShade, strength: 0.42 * shown, clock: kit.clock, detail: 0.4 })
        kit.swaths.add({ pattern: 'corona', ...position, y: 0.24, width: (radius * 2) / 0.76, colour: moonlight, trim: gold, strength: (0.26 + beatPulse * 0.34 + Math.exp(-age * 5) * 0.3) * shown, isGrand: isEvolved, clock: kit.clock })
      }
      cuts.each(seconds, ({ heading, length, halfAngle, side, isEvolved }, spent) =>
        kit.swaths.add({ pattern: 'crescent', ...player.position, y: 1, yaw: yawTowards(heading), width: length * 2.06, colour: tints.main, trim: brightGold, progress: easeOut(spent), strength: (isEvolved ? 0.85 : 1.1) * (1 - spent ** 3), isGrand: isEvolved, halfAngle, side }),
      )
    },
    clear: cuts.clear,
  }
}
