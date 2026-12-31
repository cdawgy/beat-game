import { ConeGeometry, IcosahedronGeometry, OctahedronGeometry } from 'three'
import type { CreateAttack } from '../../scene/effects/arsenal/kit'
import { createMoments } from '../../scene/effects/arsenal/moments'
import { between, calmFor, createRoster, dimmed, easeOut, flyersOf, happensThisFrame, madeBy, refill } from '../../scene/effects/arsenal/shared'
import { brightGold, gold, paleLight, tintsOf } from '../../scene/effects/arsenal/tints'
import { joined } from '../../scene/effects/geometry'
import { createInstances, yawTowards } from '../../scene/effects/instances'
import { glowing, glowMaterial } from '../../scene/effects/materials'
import type { Frame } from '../../scene/frame'
import type { Point } from '../../world/maths'
import type { Blast, Flyer } from '../../world/state'

const capacity = 140
const gatherSeconds = 0.45
const burstSeconds = 0.65
const orbitRadius = 1.9
const mostGatheredPerFrame = 2
const soulsPerBurst = 14

const flameGeometry = () => joined(new IcosahedronGeometry(0.3, 1), new ConeGeometry(0.26, 0.85, 7).toNonIndexed().translate(0, 0.52, 0))

export const createSoulLantern: CreateAttack = (kit) => {
  const tints = tintsOf('soulLantern')
  const haze = glowing('#7dffd6', 0.55)
  const flames = createInstances(flameGeometry(), glowMaterial(0.8), capacity)
  const hearts = createInstances(new OctahedronGeometry(0.17), glowMaterial(), capacity)
  const layers = [flames, hearts]
  const gathering = createMoments<Point>(12)
  const bursts = createMoments<Blast>(8)
  const roster = createRoster<Flyer>()
  let carriesLantern = false

  const drawSoul = (x: number, y: number, z: number, size: number, isGolden: boolean, lean = 0, yaw = 0) => {
    const flicker = 1 + Math.sin(kit.clock * 17 + x * 3 + z * 5) * 0.12
    flames.add({ x, y, z, yaw, pitch: lean, scaleX: size, scaleY: size * flicker, scaleZ: size, colour: tints.main })
    hearts.add({ x, y, z, yaw: kit.clock * 4, scaleX: size * (isGolden ? 1.5 : 1), colour: isGolden ? brightGold : paleLight })
  }

  const orbitOf = (index: number, count: number, { x, z }: Point) => {
    const angle = kit.clock * 1.9 + (index / Math.max(1, count)) * Math.PI * 2
    const radius = orbitRadius + (index % 2) * 0.5
    return { x: x + Math.sin(angle) * radius, y: 1.5 + Math.sin(angle * 2 + index) * 0.35, z: z + Math.cos(angle) * radius }
  }

  const drawHeld = ({ battle, player, beatPulse }: Frame, isEvolved: boolean) => {
    for (let soul = 0; soul < battle.souls; soul++) {
      const { x, y, z } = orbitOf(soul, battle.souls, player.position)
      drawSoul(x, y, z, 0.8 + beatPulse * 0.25, isEvolved)
    }
    if (battle.souls) kit.swaths.add({ pattern: 'corona', ...player.position, y: 0.2, width: (orbitRadius + 0.5) * 2.7, colour: haze, trim: gold, strength: Math.min(0.55, battle.souls * 0.05) + beatPulse * 0.15, isGrand: isEvolved, clock: kit.clock })
  }

  const drawHunter = (soul: Flyer, calm: number, seconds: number) => {
    const { position, heading, size, age } = soul
    const { seed } = kit.memoryOf(soul)
    const y = 1.3 + Math.sin(age * 9 + seed * 6) * 0.25
    drawSoul(position.x, y, position.z, size * 1.15, true, -Math.PI / 2, yawTowards(heading))
    kit.trails.follow(soul, position.x, y, position.z, { width: 0.75 * size, colour: dimmed(tints.soft, calm) })
    if (happensThisFrame(12, seconds)) kit.sparks.emit({ ...position, y, velocityX: between(-1, 1), velocityY: between(1, 3), velocityZ: between(-1, 1), life: between(0.3, 0.55), size: between(0.14, 0.28), from: Math.random() < 0.4 ? brightGold : tints.bright, to: tints.faint })
  }

  const vanish = ({ position }: Flyer) => {
    for (let wisp = 0; wisp < 8; wisp++) kit.sparks.emit({ ...position, y: 1.2, velocityX: between(-7, 7), velocityY: between(1, 8), velocityZ: between(-7, 7), life: between(0.25, 0.45), size: between(0.18, 0.36), drag: 3, from: wisp % 3 ? tints.bright : brightGold, to: tints.faint })
  }

  const setFree = ({ position, isEvolved, radius }: Blast) => {
    kit.flashLight.flash(position.x, position.z, tints.main)
    for (let wisp = 0; wisp < 40; wisp++) {
      const angle = (wisp / 40) * Math.PI * 2
      const pace = radius * between(1.6, 3.4)
      kit.sparks.emit({ ...position, y: 1.2, velocityX: Math.sin(angle) * pace, velocityY: between(1, 7), velocityZ: Math.cos(angle) * pace, life: between(0.4, 0.85), size: between(0.18, 0.4), gravity: -4, drag: 2.6, from: isEvolved && wisp % 3 === 0 ? brightGold : tints.bright, to: tints.faint })
    }
  }

  const drawBurst = ({ position, radius, isEvolved }: Blast, spent: number) => {
    const spread = easeOut(spent)
    const fade = (1 - spent) ** 1.2
    kit.swaths.add({ pattern: 'corona', ...position, y: 0.28, width: (radius * 2 * (0.25 + spread * 0.75)) / 0.76, colour: tints.main, trim: brightGold, strength: calmFor(bursts.countActive(), 1) * fade, isGrand: isEvolved, clock: kit.clock })
    for (let soul = 0; soul < soulsPerBurst; soul++) {
      const angle = (soul / soulsPerBurst) * Math.PI * 2 + spread * 0.9
      const distance = radius * spread * 0.92
      drawSoul(position.x + Math.sin(angle) * distance, 1.1 + spread * 2.2, position.z + Math.cos(angle) * distance, 1.5 * fade, isEvolved && soul % 2 === 0)
    }
  }

  return {
    objects: layers.map((layer) => layer.mesh),
    react(events) {
      for (const blast of madeBy(events.blasts, 'soulLantern')) {
        bursts.start(blast, burstSeconds)
        setFree(blast)
      }
      if (carriesLantern) events.deaths.slice(0, mostGatheredPerFrame).forEach(({ position }) => gathering.start(position, gatherSeconds))
    },
    update(frame) {
      const { battle, player, seconds } = frame
      carriesLantern = !!battle.loadout.soulLantern
      const hunting = flyersOf(battle, 'soulLantern')
      roster.meet(hunting, vanish)
      refill(layers, () => {
        drawHeld(frame, battle.evolved.includes('soulLantern'))
        hunting.forEach((soul) => drawHunter(soul, calmFor(hunting.length, 8), seconds))
        gathering.each(seconds, (from, spent) => {
          const drawn = spent * spent
          const [x, z] = [from.x + (player.position.x - from.x) * drawn, from.z + (player.position.z - from.z) * drawn]
          const y = 1 + Math.sin(spent * Math.PI) * 1.8
          drawSoul(x, y, z, 0.9, false)
          kit.trails.follow(from, x, y, z, { width: 0.5, colour: haze })
        })
        bursts.each(seconds, drawBurst)
      })
    },
    clear() {
      roster.clear()
      gathering.clear()
      bursts.clear()
    },
  }
}
