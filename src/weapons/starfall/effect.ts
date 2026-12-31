import { ConeGeometry, OctahedronGeometry } from 'three'
import type { CreateAttack } from '../../scene/effects/arsenal/kit'
import { createMoments } from '../../scene/effects/arsenal/moments'
import { between, calmFor, dimmed, easeOut, madeBy, placedOf, refill } from '../../scene/effects/arsenal/shared'
import { brightGold, gold, paleLight, tintsOf } from '../../scene/effects/arsenal/tints'
import { joined } from '../../scene/effects/geometry'
import { createInstances } from '../../scene/effects/instances'
import { glowMaterial } from '../../scene/effects/materials'
import type { Blast, Placed } from '../../world/state'

const capacity = 60
const flashSeconds = 0.5
const usualRadius = 2.6
const approach = { x: -7, y: 22, z: -8 }
const distance = Math.hypot(approach.x, approach.y, approach.z)
const yaw = Math.atan2(-approach.x, -approach.z)
const pitch = Math.asin(approach.y / distance)

const starGeometry = () =>
  joined(...[0, 1, 2, 3].map((spike) => new OctahedronGeometry(0.85).scale(0.3, 1, 0.3).rotateZ((spike * Math.PI) / 4)), new OctahedronGeometry(0.42))

export const createStarfall: CreateAttack = (kit) => {
  const tints = tintsOf('starfall')
  const stars = createInstances(starGeometry(), glowMaterial(), capacity)
  const tails = createInstances(new ConeGeometry(0.42, 8, 7, 1, true).rotateX(-Math.PI / 2).translate(0, 0, -4.1), glowMaterial(0.34), capacity * 2)
  const layers = [stars, tails]
  const flashes = createMoments<Blast>(40)

  const fall = (star: Placed, isEvolved: boolean, calm: number, barPosition: number, seconds: number) => {
    const { position, radius, startsAtBar, hasTriggered } = star
    const memory = kit.memoryOf(star)
    if (memory.firstBar < 0) memory.firstBar = barPosition
    const fallen = 1 - (startsAtBar - barPosition) / Math.max(0.05, startsAtBar - memory.firstBar)
    if (hasTriggered || fallen < 0 || fallen >= 1) return
    const size = Math.sqrt(radius / usualRadius)
    const away = 1 - fallen ** 1.6
    const place = { x: position.x + approach.x * away, y: 0.5 + approach.y * away, z: position.z + approach.z * away }
    stars.add({ ...place, yaw: 0.3, pitch: -0.6, roll: fallen * 9, scaleX: size * 1.05, colour: dimmed(tints.bright, calm) })
    tails.add({ ...place, yaw, pitch, scaleX: size, colour: dimmed(tints.bright, calm) })
    if (radius >= usualRadius) tails.add({ ...place, yaw, pitch, scaleX: size * 1.6, scaleZ: size * 1.25, colour: dimmed(isEvolved ? gold : tints.soft, calm) })
    kit.swaths.add({ pattern: 'star', ...position, y: 0.24, width: radius * (1.9 - fallen * 0.7), colour: tints.main, trim: gold, strength: (0.25 + fallen * 0.5) * calm, isGrand: isEvolved, clock: fallen * 2.4, detail: 5 })
    if (Math.random() < seconds * 70) kit.sparks.emit({ ...place, velocityX: between(-2, 2), velocityY: between(-2, 2), velocityZ: between(-2, 2), life: between(0.25, 0.5), size: between(0.18, 0.4) * size, from: isEvolved && Math.random() < 0.5 ? brightGold : tints.bright, to: tints.faint })
  }

  const burstOpen = ({ position, radius, isEvolved }: Blast) => {
    const count = Math.round(8 + radius * 4)
    for (let piece = 0; piece < count; piece++) {
      const angle = (Math.floor(Math.random() * 5) / 5) * Math.PI * 2 + between(-0.22, 0.22)
      const pace = radius * between(1.5, 6)
      kit.sparks.emit({ ...position, y: 0.6, velocityX: Math.sin(angle) * pace, velocityY: between(2, 12), velocityZ: Math.cos(angle) * pace, life: between(0.35, 0.7), size: between(0.16, 0.42), gravity: 15, drag: 3, from: isEvolved && piece % 2 ? brightGold : tints.bright, to: tints.faint })
    }
    kit.flashLight.flash(position.x, position.z, tints.main)
  }

  const drawFlash = ({ position, radius, isEvolved }: Blast, spent: number) => {
    const calm = calmFor(flashes.countActive(), 1.5)
    kit.swaths.add({ pattern: 'star', ...position, y: 0.28, width: radius * (0.8 + easeOut(spent) * 1.7), colour: tints.bright, trim: brightGold, strength: 1.1 * calm * (1 - spent) ** 1.6, isGrand: isEvolved, clock: 4 + spent * 0.8, detail: 5 })
    kit.swaths.add({ pattern: 'sunwheel', ...position, y: 0.3, width: radius * 1.3 * easeOut(Math.min(1, spent * 2)), colour: paleLight, trim: brightGold, strength: calm * (1 - spent) ** 3, isGrand: isEvolved, detail: 10 })
    if (spent < 0.4) stars.add({ x: position.x, y: 0.9, z: position.z, pitch: -0.9, scaleX: (radius / usualRadius) * (1.2 + spent * 3) * (1 - spent / 0.4) * 0.8, colour: dimmed(tints.bright, calm) })
  }

  return {
    objects: layers.map((layer) => layer.mesh),
    react(events) {
      for (const blast of madeBy(events.blasts, 'starfall')) {
        flashes.start(blast, flashSeconds)
        burstOpen(blast)
      }
    },
    update: ({ battle, barPosition, seconds }) =>
      refill(layers, () => {
        const stars = placedOf(battle, 'starfall')
        const calm = calmFor(stars.filter((star) => !star.hasTriggered).length, 2)
        stars.forEach((star) => fall(star, battle.evolved.includes('starfall'), calm, barPosition, seconds))
        flashes.each(seconds, drawFlash)
      }),
    clear: flashes.clear,
  }
}
