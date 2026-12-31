import { BoxGeometry, ConeGeometry, IcosahedronGeometry } from 'three'
import type { CreateAttack } from '../../scene/effects/arsenal/kit'
import { createMoments } from '../../scene/effects/arsenal/moments'
import { between, calmFor, createRoster, dimmed, easeOut, flyersOf, happensThisFrame, refill } from '../../scene/effects/arsenal/shared'
import { brightGold, gold, tintsOf } from '../../scene/effects/arsenal/tints'
import { joined, painted } from '../../scene/effects/geometry'
import { createInstances, yawTowards } from '../../scene/effects/instances'
import { glowing, glowMaterial, solidMaterial } from '../../scene/effects/materials'
import type { Point } from '../../world/maths'
import type { Flyer } from '../../world/state'

const capacity = 90
const wailSeconds = 0.3
const wailReach = 1.9
const socket = '#120d1c'

const skullGeometry = () =>
  joined(
    painted(new IcosahedronGeometry(0.5, 1).scale(0.95, 0.95, 1.05), '#e8dcc0'),
    painted(new BoxGeometry(0.5, 0.3, 0.42), '#cbbd9c').translate(0, -0.36, 0.26),
    painted(new BoxGeometry(0.2, 0.22, 0.2), socket).translate(0.2, 0.06, 0.45),
    painted(new BoxGeometry(0.2, 0.22, 0.2), socket).translate(-0.2, 0.06, 0.45),
    painted(new BoxGeometry(0.09, 0.12, 0.1), socket).translate(0, -0.15, 0.5),
    painted(new BoxGeometry(0.05, 0.16, 0.05), socket).translate(0.1, -0.42, 0.47),
    painted(new BoxGeometry(0.05, 0.16, 0.05), socket).translate(-0.1, -0.42, 0.47),
  )

const crownGeometry = () =>
  joined(...[0, 1, 2, 3, 4].map((point) => new ConeGeometry(0.12, 0.5, 4).translate(0, 0.68, 0.34).rotateY((point / 5) * Math.PI * 2)))

export const createBoneFlute: CreateAttack = (kit) => {
  const tints = tintsOf('boneFlute')
  const ghostly = glowing('#d8e6c8', 0.75)
  const skulls = createInstances(skullGeometry(), solidMaterial(), capacity)
  const veils = createInstances(new ConeGeometry(0.62, 2.3, 7, 3, true).rotateX(-Math.PI / 2).translate(0, -0.05, -0.75), glowMaterial(0.2), capacity)
  const crowns = createInstances(crownGeometry(), glowMaterial(), capacity)
  const layers = [skulls, veils, crowns]
  const boneLight = glowing('#ffffff', 0.72)
  const wails = createMoments<Point & { isEvolved: boolean }>(40)
  const roster = createRoster<Flyer>()

  const moan = ({ position, isEvolved }: Flyer, y: number, count: number) => {
    for (let wisp = 0; wisp < count; wisp++) {
      kit.sparks.emit({ ...position, y, velocityX: between(-4, 4), velocityY: between(1, 6), velocityZ: between(-4, 4), life: between(0.3, 0.6), size: between(0.18, 0.4), drag: 2, from: isEvolved && wisp % 2 ? brightGold : tints.bright, to: tints.faint })
    }
  }

  const wail = (spirit: Flyer) => {
    wails.start({ ...spirit.position, isEvolved: spirit.isEvolved }, wailSeconds)
    moan(spirit, 1.4, 8)
  }

  const draw = (spirit: Flyer, calm: number, beatPulse: number, seconds: number) => {
    const { position, heading, size, isEvolved, age, struck } = spirit
    const memory = kit.memoryOf(spirit)
    const weave = Math.sin(age * 11 + memory.seed * 6)
    const y = 1.5 + Math.sin(age * 7 + memory.seed * 9) * 0.3
    if (memory.isNew) moan(spirit, y, 4)
    if (struck.size > memory.strikes) wail(spirit)
    memory.isNew = false
    memory.strikes = struck.size
    const x = position.x + heading.z * weave * 0.35
    const z = position.z - heading.x * weave * 0.35
    const placement = { x, y, z, yaw: yawTowards(heading) - weave * 0.35, pitch: -0.42, scaleX: size * (isEvolved ? 1.2 : 1.05) * (0.95 + beatPulse * 0.18) }
    skulls.add({ ...placement, colour: boneLight })
    veils.add({ ...placement, pitch: 0, scaleZ: placement.scaleX * (1.1 + weave * 0.15), colour: dimmed(ghostly, calm) })
    if (isEvolved) crowns.add({ ...placement, colour: dimmed(brightGold, calm) })
    kit.trails.follow(spirit, x, y - 0.15, z, { width: 0.85 * size, colour: dimmed(isEvolved && memory.seed < 0.5 ? gold : tints.soft, calm) })
    if (happensThisFrame(7, seconds)) moan(spirit, y, 1)
  }

  return {
    objects: layers.map((layer) => layer.mesh),
    update({ battle, beatPulse, seconds }) {
      const flying = flyersOf(battle, 'boneFlute')
      roster.meet(flying, wail)
      refill(layers, () => flying.forEach((spirit) => draw(spirit, calmFor(flying.length, 6), beatPulse, seconds)))
      wails.each(seconds, ({ x, z, isEvolved }, spent) =>
        kit.swaths.add({ pattern: 'corona', x, z, y: 0.9, width: (wailReach * 2 * (0.35 + easeOut(spent) * 0.65)) / 0.76, colour: tints.soft, trim: gold, strength: 0.7 * calmFor(wails.countActive(), 3) * (1 - spent), isGrand: isEvolved, clock: kit.clock }),
      )
    },
    clear() {
      roster.clear()
      wails.clear()
    },
  }
}
