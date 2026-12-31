import { IcosahedronGeometry, OctahedronGeometry } from 'three'
import type { CreateAttack } from '../../scene/effects/arsenal/kit'
import { createMoments } from '../../scene/effects/arsenal/moments'
import { between, calmFor, easeOut, flyersOf, happensThisFrame, madeBy, overshoot, refill } from '../../scene/effects/arsenal/shared'
import { brightGold, paleLight, tintsOf } from '../../scene/effects/arsenal/tints'
import { facetShaded } from '../../scene/effects/geometry'
import { createInstances } from '../../scene/effects/instances'
import { glowing, glowMaterial, solidMaterial } from '../../scene/effects/materials'
import type { Blast, Flyer } from '../../world/state'

const capacity = 24
const shardsPerOrb = 6
const spikesPerBlast = 18
const height = 1.7
const orbRadius = 0.95
const burstSeconds = 0.75

type Spike = { x: number; z: number; yaw: number; lean: number; height: number; isGolden: boolean }

export const createFrostOrb: CreateAttack = (kit) => {
  const tints = tintsOf('frostOrb')
  const iceTint = glowing('#9adfff', 0.75)
  const spikeTint = glowing('#a8e6ff', 0.85)
  const ice = solidMaterial()
  ice.transparent = true
  ice.opacity = 0.5
  const orbs = createInstances(facetShaded(new IcosahedronGeometry(orbRadius, 0)), ice, capacity)
  const auras = createInstances(new IcosahedronGeometry(orbRadius * 1.35, 1), glowMaterial(0.13), capacity)
  const hearts = createInstances(new OctahedronGeometry(orbRadius * 0.5), glowMaterial(), capacity)
  const shards = createInstances(facetShaded(new OctahedronGeometry(0.26).scale(0.7, 1.9, 0.7)), solidMaterial(), capacity * shardsPerOrb + spikesPerBlast * 6)
  const layers = [orbs, auras, hearts, shards]
  hearts.mesh.renderOrder = 4
  const bursts = createMoments<Blast>(8)
  const spikes = createMoments<Spike>(spikesPerBlast * 6)

  const breatheMist = ({ position, size }: Flyer) =>
    kit.sparks.emit({ x: position.x + between(-1, 1) * size, y: between(0.4, 1.6), z: position.z + between(-1, 1) * size, velocityX: between(-1, 1), velocityY: between(-0.4, 0.8), velocityZ: between(-1, 1), life: between(0.5, 0.9), size: between(0.14, 0.4), from: tints.soft, to: tints.faint })

  const draw = (orb: Flyer, calm: number, beatPulse: number, seconds: number) => {
    const { position, isEvolved, age, secondsLeft } = orb
    const { seed } = kit.memoryOf(orb)
    const presence = Math.min(1, 0.3 + age * 4) * Math.min(1, 0.4 + secondsLeft * 4)
    const size = 0.85 * Math.sqrt(orb.size) * presence
    const swell = size * (1 + beatPulse * 0.16)
    const centre = { x: position.x, y: height + Math.sin(age * 3) * 0.15, z: position.z }
    orbs.add({ ...centre, yaw: age * 1.1 + seed * 6, pitch: age * 0.7, scaleX: swell, colour: iceTint })
    auras.add({ ...centre, yaw: -age, scaleX: size * (1.02 + beatPulse * 0.3), colour: tints.main })
    hearts.add({ ...centre, yaw: age * 3, scaleX: swell * (isEvolved ? 1.5 : 1), colour: isEvolved ? brightGold : paleLight })
    for (let shard = 0; shard < shardsPerOrb; shard++) {
      const angle = age * 2.4 + seed * 6 + (shard / shardsPerOrb) * Math.PI * 2
      const distance = size * (1.65 + beatPulse * 0.3)
      shards.add({ x: centre.x + Math.sin(angle) * distance, y: centre.y + Math.sin(angle * 2 + seed) * 0.35, z: centre.z + Math.cos(angle) * distance, yaw: angle, pitch: Math.PI / 2 - 0.35, scaleX: size * (isEvolved ? 1.15 : 0.85), colour: isEvolved && shard % 3 === 0 ? brightGold : spikeTint })
    }
    kit.swaths.add({ pattern: 'flake', x: position.x, z: position.z, y: 0.22, width: orb.size * presence * (3.9 + beatPulse * 0.5), colour: tints.main, trim: brightGold, strength: (0.35 + beatPulse * 0.45) * calm, isGrand: isEvolved, clock: age * 1.6 + seed })
    if (happensThisFrame(26, seconds)) breatheMist(orb)
  }

  const raiseSpikes = ({ position, radius }: Blast) => {
    for (let spike = 0; spike < spikesPerBlast; spike++) {
      const isOuter = spike >= 6
      const angle = (spike / (isOuter ? 12 : 6)) * Math.PI * 2 + Math.random() * 0.3
      const distance = radius * (isOuter ? between(0.62, 0.82) : between(0.22, 0.36))
      spikes.start({ x: position.x + Math.sin(angle) * distance, z: position.z + Math.cos(angle) * distance, yaw: angle, lean: isOuter ? 0.5 : 0.22, height: isOuter ? between(2, 3) : between(3.4, 4.6), isGolden: spike % 6 === 0 }, burstSeconds, isOuter ? 0.06 : 0)
    }
  }

  const drawSpike = ({ x, z, yaw, lean, height: tall, isGolden }: Spike, spent: number) => {
    const grown = spent < 0.25 ? overshoot(spent / 0.25) : 1 - Math.max(0, (spent - 0.65) / 0.35)
    shards.add({ x, y: tall * grown * 0.28, z, yaw, pitch: lean, scaleX: 1.7 * Math.min(1, grown), scaleY: tall * grown, scaleZ: 1.7 * Math.min(1, grown), colour: isGolden ? brightGold : spikeTint })
  }

  return {
    objects: layers.map((layer) => layer.mesh),
    react(events) {
      for (const blast of madeBy(events.blasts, 'frostOrb')) {
        bursts.start(blast, burstSeconds)
        raiseSpikes(blast)
        kit.flashLight.flash(blast.position.x, blast.position.z, tints.main)
        for (let piece = 0; piece < 44; piece++) {
          const angle = Math.random() * Math.PI * 2
          const pace = blast.radius * between(2, 5)
          kit.sparks.emit({ ...blast.position, y: 1.2, velocityX: Math.sin(angle) * pace, velocityY: between(1, 9), velocityZ: Math.cos(angle) * pace, life: between(0.4, 0.8), size: between(0.18, 0.45), gravity: 12, drag: 3.5, from: piece % 5 ? tints.bright : brightGold, to: tints.faint })
        }
      }
    },
    update: ({ battle, beatPulse, seconds }) =>
      refill(layers, () => {
        const orbs = flyersOf(battle, 'frostOrb')
        orbs.forEach((orb) => draw(orb, calmFor(orbs.length, 2), beatPulse, seconds))
        spikes.each(seconds, drawSpike)
        bursts.each(seconds, ({ position, radius, isEvolved }, spent) =>
          kit.swaths.add({ pattern: 'flake', ...position, y: 0.25, width: radius * 2.1, colour: tints.main, trim: brightGold, progress: easeOut(Math.min(1, spent * 2.6)), strength: 0.8 * calmFor(bursts.countActive(), 1.5) * (1 - spent ** 2), isGrand: isEvolved }),
        )
      }),
    clear() {
      bursts.clear()
      spikes.clear()
    },
  }
}
