import { BackSide, TorusGeometry } from 'three'
import type { CreateAttack } from '../../scene/effects/arsenal/kit'
import { createMoments } from '../../scene/effects/arsenal/moments'
import { shadowClawsGeometry, shadowEyesGeometry, shadowFigureGeometry } from '../../scene/effects/arsenal/shadowFigure'
import { between, calmFor, easeOut, happensThisFrame, madeBy, placedOf, refill } from '../../scene/effects/arsenal/shared'
import { brightGold, darkness, gold, tintsOf } from '../../scene/effects/arsenal/tints'
import { createInstances, yawTowards } from '../../scene/effects/instances'
import { glowMaterial, solidMaterial } from '../../scene/effects/materials'
import type { Placed, Sweep } from '../../world/state'

const capacity = 16
const strikeSeconds = 0.3
const lungeFadeRate = 6
const strikerReach = 2

export const createShadowTwin: CreateAttack = (kit) => {
  const tints = tintsOf('shadowTwin')
  const outlineMaterial = glowMaterial(0.75)
  outlineMaterial.side = BackSide
  const figures = createInstances(shadowFigureGeometry(), solidMaterial(), capacity)
  const outlines = createInstances(shadowFigureGeometry().deleteAttribute('color'), outlineMaterial, capacity)
  const eyes = createInstances(shadowEyesGeometry(), glowMaterial(), capacity)
  const claws = createInstances(shadowClawsGeometry(), glowMaterial(), capacity)
  const crowns = createInstances(new TorusGeometry(0.5, 0.05, 4, 14).rotateX(Math.PI / 2), glowMaterial(), capacity)
  const layers = [figures, outlines, eyes, claws, crowns]
  const strikes = createMoments<Sweep>(24)
  let standing: Placed[] = []

  const rememberStrike = ({ from }: Sweep) => {
    const striker = standing.find(({ position }) => Math.hypot(position.x - from.x, position.z - from.z) < strikerReach)
    if (striker) kit.memoryOf(striker).lunge = 1
  }

  const draw = (shadow: Placed, beatPulse: number, seconds: number) => {
    const { position, facing, isEvolved, age } = shadow
    const memory = kit.memoryOf(shadow)
    memory.lunge *= Math.exp(-lungeFadeRate * seconds)
    const forward = memory.lunge * 1.1
    const x = position.x + Math.sin(facing) * forward
    const z = position.z + Math.cos(facing) * forward
    const size = isEvolved ? 1.3 : 1.2
    const placement = { x, y: 0.12 + Math.sin(age * 4 + memory.seed * 6) * 0.08, z, yaw: facing, pitch: memory.lunge * 0.5, scaleX: size, scaleY: size * (1 + beatPulse * 0.06), scaleZ: size }
    figures.add(placement)
    outlines.add({ ...placement, scaleX: size * 1.13, scaleY: placement.scaleY * 1.05, scaleZ: size * 1.13, colour: tints.bright })
    eyes.add({ ...placement, colour: isEvolved ? brightGold : tints.bright })
    claws.add({ ...placement, scaleZ: size * (0.8 + memory.lunge * 0.7), colour: isEvolved ? gold : tints.bright })
    if (isEvolved) crowns.add({ x, y: 3.6 + beatPulse * 0.15, z, yaw: age, scaleX: 1, colour: brightGold })
    kit.shades.add({ pattern: 'pool', x, z, y: 0.17, width: 3.6, colour: darkness, strength: 0.6, clock: age * 2 })
    kit.trails.follow(shadow, x, 1.2, z, { width: 1.5, colour: tints.main })
    if (happensThisFrame(16, seconds)) kit.sparks.emit({ x: x + between(-0.7, 0.7), y: between(0.2, 1.2), z: z + between(-0.7, 0.7), velocityX: between(-0.4, 0.4), velocityY: between(1.2, 3), velocityZ: between(-0.4, 0.4), life: between(0.4, 0.8), size: between(0.16, 0.36), from: isEvolved && Math.random() < 0.3 ? gold : tints.main, to: tints.faint })
  }

  const drawStrike = ({ from, heading, length, halfAngle, side, isEvolved }: Sweep, spent: number) =>
    kit.swaths.add({ pattern: 'claws', ...from, y: 1.1, yaw: yawTowards(heading), width: length * 2.1, colour: tints.bright, trim: brightGold, progress: easeOut(spent), strength: 1.1 * calmFor(strikes.countActive(), 2) * (1 - spent ** 3), isGrand: isEvolved, halfAngle: Math.min(halfAngle, 3.05), side })

  return {
    objects: layers.map((layer) => layer.mesh),
    react(events, { battle }) {
      standing = placedOf(battle, 'shadowTwin')
      for (const sweep of madeBy(events.sweeps, 'shadowTwin')) {
        strikes.start(sweep, strikeSeconds)
        rememberStrike(sweep)
        kit.flashLight.flash(sweep.from.x + sweep.heading.x * 2, sweep.from.z + sweep.heading.z * 2, tints.main)
      }
    },
    update: ({ battle, beatPulse, seconds }) =>
      refill(layers, () => {
        placedOf(battle, 'shadowTwin').forEach((shadow) => draw(shadow, beatPulse, seconds))
        strikes.each(seconds, drawStrike)
      }),
    clear: strikes.clear,
  }
}
