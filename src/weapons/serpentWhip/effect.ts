import { ConeGeometry, OctahedronGeometry } from 'three'
import type { CreateAttack } from '../../scene/effects/arsenal/kit'
import { createMoments } from '../../scene/effects/arsenal/moments'
import { between, easeOut, happensThisFrame, madeBy, refill } from '../../scene/effects/arsenal/shared'
import { brightGold, tintsOf } from '../../scene/effects/arsenal/tints'
import { joined, painted } from '../../scene/effects/geometry'
import { createInstances, yawTowards } from '../../scene/effects/instances'
import { glowing, solidMaterial } from '../../scene/effects/materials'
import type { Frame } from '../../scene/frame'
import type { Point } from '../../world/maths'
import type { Sweep } from '../../world/state'

const lashSeconds = 0.34
const coilSeconds = 0.5
const height = 1
const lashHalfWidth = 1.7
const fullTurn = Math.PI * 2
const mostVenomDrops = 6

const headGeometry = () =>
  joined(
    painted(new OctahedronGeometry(0.55).scale(1, 0.55, 1.5), '#5fae2c'),
    painted(new OctahedronGeometry(0.36).scale(1.7, 0.6, 0.9), '#4a8c22').translate(0, 0, -0.35),
    painted(new OctahedronGeometry(0.13), '#fff06a', 1.6).translate(0.3, 0.22, 0.3),
    painted(new OctahedronGeometry(0.13), '#fff06a', 1.6).translate(-0.3, 0.22, 0.3),
    painted(new ConeGeometry(0.07, 0.4, 4).rotateX(Math.PI * 0.62), '#fffbe0', 1.4).translate(0.2, -0.08, 0.85),
    painted(new ConeGeometry(0.07, 0.4, 4).rotateX(Math.PI * 0.62), '#fffbe0', 1.4).translate(-0.2, -0.08, 0.85),
  )

const extentAt = (spent: number) => (spent < 0.45 ? easeOut(spent / 0.45) : 1 - Math.max(0, (spent - 0.6) / 0.4) ** 2 * 0.75)

const bendAt = (metres: number, along: number, clock: number) => {
  const rise = Math.min(1, along / 0.35)
  const settle = Math.min(1, Math.max(0, (along - 0.7) / 0.3))
  return Math.sin(metres * 1.15 - clock * 16) * lashHalfWidth * 0.42 * rise * rise * (3 - 2 * rise) * (1 - 0.6 * settle * settle * (3 - 2 * settle))
}

export const createSerpentWhip: CreateAttack = (kit) => {
  const tints = tintsOf('serpentWhip')
  const venom = { from: glowing('#a4ff3c', 1.5), to: glowing('#1f5a10', 1) }
  const lashes = createMoments<Sweep>(16)
  const heads = createInstances(headGeometry(), solidMaterial(), 16)

  const drip = ({ x, z }: Point, isGolden = false, liveliness = 1) =>
    kit.sparks.emit({ x: x + between(-0.4, 0.4), y: 1.1, z: z + between(-0.4, 0.4), velocityX: between(-4, 4) * liveliness, velocityY: between(1, 5) * liveliness, velocityZ: between(-4, 4) * liveliness, life: between(0.3, 0.55), size: between(0.16, 0.36), gravity: 18, drag: 1, from: isGolden ? brightGold : venom.from, to: venom.to })

  const drawLash = ({ heading, length, halfWidth, isEvolved }: Sweep, spent: number, { x, z }: Point) => {
    const extent = extentAt(spent)
    const metres = extent * length
    const bend = bendAt(metres, extent, kit.clock)
    const girth = Math.max(1, halfWidth)
    const head = { x: x + heading.x * metres + heading.z * bend, z: z + heading.z * metres - heading.x * bend }
    kit.swaths.add({ pattern: 'lash', x: x + (heading.x * length) / 2, z: z + (heading.z * length) / 2, y: height, yaw: yawTowards(heading), width: lashHalfWidth * 2, length, colour: tints.main, trim: brightGold, progress: extent, strength: 1.1 * (1 - spent ** 5), isGrand: isEvolved, clock: kit.clock, detail: girth })
    heads.add({ ...head, y: height + 0.1, yaw: yawTowards(heading) + Math.cos(metres * 1.15 - kit.clock * 16) * 0.5, scaleX: girth * (1 - spent ** 6) })
    if (spent < 0.6) drip(head)
  }

  const drawCoil = ({ length, side }: Sweep, spent: number, { x, z }: Point) => {
    const progress = easeOut(Math.min(1, spent * 1.25))
    const share = progress * fullTurn * side
    const radius = length * 0.86 + Math.sin(progress * fullTurn * 7 - kit.clock * 12) * 0.34
    const head = { x: x + Math.sin(share) * radius, z: z + Math.cos(share) * radius }
    kit.swaths.add({ pattern: 'coil', x, z, y: height, width: length * 2.16, colour: tints.main, trim: brightGold, progress, strength: 0.95 * (1 - spent ** 3), isGrand: true, side, clock: kit.clock, detail: 1.25 })
    heads.add({ ...head, y: height + 0.15, yaw: share + (Math.PI / 2) * side, scaleX: 1.7 * (1 - spent ** 6) })
    if (spent < 0.8) for (let drop = 0; drop < 3; drop++) drip(head, drop === 0)
  }

  const showVenom = ({ battle, seconds }: Frame) => {
    if (!battle.loadout.serpentWhip) return
    let drops = 0
    for (const enemy of battle.enemies) {
      if (drops >= mostVenomDrops) return
      if (enemy.burnSecondsLeft <= 0 || !happensThisFrame(5, seconds)) continue
      drip(enemy.position, false, 0.35)
      drops++
    }
  }

  return {
    objects: [heads.mesh],
    react(events) {
      for (const sweep of madeBy(events.sweeps, 'serpentWhip')) {
        const isCoil = sweep.halfAngle > 0
        lashes.start(sweep, isCoil ? coilSeconds : lashSeconds)
        kit.flashLight.flash(sweep.from.x + sweep.heading.x * 3, sweep.from.z + sweep.heading.z * 3, tints.soft)
      }
    },
    update(frame) {
      refill([heads], () => lashes.each(frame.seconds, (sweep, spent) => (sweep.halfAngle > 0 ? drawCoil : drawLash)(sweep, spent, frame.player.position)))
      showVenom(frame)
    },
    clear: lashes.clear,
  }
}
