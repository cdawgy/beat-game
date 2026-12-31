import type { Point } from '../../../world/maths'
import { createInstances } from '../instances'
import { glowing, glowMaterial } from '../materials'
import type { CreateAttack } from './kit'
import { createMoments } from './moments'
import { shadowFigureGeometry } from './shadowFigure'
import { between, easeOut, refill } from './shared'
import { brightGold } from './tints'

const flickerSeconds = 0.32
const risingSeconds = 1.3
const feathersPerWing = 110
const embersInColumn = 80
const phoenixReach = 9

export const createRelicFlashes: CreateAttack = (kit) => {
  const pale = glowing('#dfe8ff', 0.9)
  const flame = { heart: glowing('#fff0b0', 1.6), body: glowing('#ff8a1f', 1.5), ember: glowing('#c22a08', 0.8) }
  const ghosts = createInstances(shadowFigureGeometry().deleteAttribute('color'), glowMaterial(0.4), 24)
  const dodges = createMoments<Point & { yaw: number }>(6)
  const risings = createMoments<Point>(2)

  const spreadWings = ({ x, z }: Point) => {
    for (const side of [1, -1]) {
      for (let feather = 0; feather < feathersPerWing; feather++) {
        const share = Math.random()
        const span = 1 + share * phoenixReach
        const lift = 1 + Math.sin(share * Math.PI * 0.62) * 6.5
        const hang = Math.random() * (1 - share * 0.35) * 4.2
        kit.sparks.emit({
          x: x + side * span * 0.35, y: 1.5, z,
          velocityX: side * span * 3.4, velocityY: (lift - hang) * 2.6, velocityZ: (hang - lift) * 2.6,
          life: between(0.8, 1.25), delay: share * 0.12, size: between(0.3, 0.75), gravity: 3, drag: 4,
          from: hang < 0.6 ? flame.heart : flame.body, to: flame.ember,
        })
      }
    }
    for (let ember = 0; ember < embersInColumn; ember++) {
      const angle = Math.random() * Math.PI * 2
      kit.sparks.emit({ x: x + Math.sin(angle) * 0.8, y: 0.5, z: z + Math.cos(angle) * 0.8, velocityX: Math.sin(angle) * 2.5, velocityY: between(8, 26), velocityZ: Math.cos(angle) * 2.5, life: between(0.6, 1.2), delay: Math.random() * 0.25, size: between(0.3, 0.7), gravity: 5, drag: 1.6, from: ember % 3 ? flame.body : brightGold, to: flame.ember })
    }
    kit.flashLight.flash(x, z, flame.body)
  }

  return {
    objects: [ghosts.mesh],
    react(events, { player }) {
      if (events.hasDodged) dodges.start({ ...player.position, yaw: player.facing }, flickerSeconds)
      if (!events.hasRisen) return
      risings.start(player.position, risingSeconds)
      spreadWings(player.position)
    },
    update: ({ seconds }) =>
      refill([ghosts], () => {
        dodges.each(seconds, ({ x, z, yaw }, spent) => {
          for (const side of [1, -1]) {
            const apart = side * (0.4 + easeOut(spent) * 1.9)
            ghosts.add({ x: x + Math.cos(yaw) * apart, y: 0.1, z: z - Math.sin(yaw) * apart, yaw, scaleX: 1 - spent * 0.5, scaleY: 1.05, scaleZ: 1 - spent * 0.5, colour: pale })
          }
          kit.swaths.add({ pattern: 'crescent', x, z, y: 0.4, yaw, width: 4.4 + spent * 1.6, colour: pale, progress: easeOut(spent), strength: 0.8 * (1 - spent) })
        })
        risings.each(seconds, ({ x, z }, spent) => {
          kit.swaths.add({ pattern: 'sunwheel', x, z, y: 0.3, width: phoenixReach * 2.2 * easeOut(Math.min(1, spent * 2)), colour: flame.body, trim: brightGold, strength: 0.7 * (1 - spent) ** 1.5, isGrand: true, clock: spent * 2, detail: 12 })
          kit.swaths.add({ pattern: 'corona', x, z, y: 0.32, width: phoenixReach * 3 * easeOut(spent), colour: flame.body, trim: brightGold, strength: (1 - spent) ** 1.5, isGrand: true, clock: spent * 5 })
        })
      }),
    clear() {
      dodges.clear()
      risings.clear()
    },
  }
}
