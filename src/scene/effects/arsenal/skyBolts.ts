import { BoxGeometry, Matrix4, Quaternion, Vector3 } from 'three'
import type { Point } from '../../../world/maths'
import { joined } from '../geometry'
import { createInstances } from '../instances'
import { glowMaterial } from '../materials'
import type { Kit } from './kit'
import { createMoments } from './moments'
import { calmFor, dimmed } from './shared'
import { brightGold, tintsOf } from './tints'

const capacity = 40
const boltSeconds = 0.2
const joints = [[0, 0], [0.45, 1.6], [-0.35, 3.1], [0.5, 5], [-0.15, 6.8], [0.6, 9]]

const segmentBetween = ([startX, startY]: number[], [endX, endY]: number[], thickness: number) => {
  const span = new Vector3(endX - startX, endY - startY, 0)
  const turn = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), span.clone().normalize())
  return new BoxGeometry(thickness, span.length() + thickness * 0.4, thickness).applyMatrix4(new Matrix4().compose(new Vector3((startX + endX) / 2, (startY + endY) / 2, 0), turn, new Vector3(1, 1, 1)))
}

const boltGeometry = (thickness: number) =>
  joined(
    ...joints.slice(1).map((joint, index) => segmentBetween(joints[index], joint, thickness)),
    segmentBetween([-0.35, 3.1], [-1.5, 1.7], thickness * 0.6),
    segmentBetween([-0.15, 6.8], [1.2, 5.3], thickness * 0.6),
  )

export const createSkyBolts = (kit: Kit) => {
  const tints = tintsOf('thunderSpear')
  const strikes = createMoments<Point & { yaw: number; reach: number }>(capacity)
  const cores = createInstances(boltGeometry(0.13), glowMaterial(0.8), capacity)
  const halos = createInstances(boltGeometry(0.32), glowMaterial(0.1), capacity)

  return {
    layers: [cores, halos],
    strike({ x, z }: Point, reach: number, delay = 0) {
      strikes.start({ x, z, yaw: Math.random() * 1.4 - 0.7, reach }, boltSeconds, delay)
    },
    draw(seconds: number) {
      const calm = calmFor(strikes.countActive(), 3)
      strikes.each(seconds, ({ x, z, yaw, reach }, spent) => {
        const flicker = spent > 0.35 && spent < 0.5 ? 0.35 : 1 - spent * 0.7
        const placement = { x, y: 0, z, yaw: spent > 0.4 ? yaw + Math.PI : yaw, scaleX: flicker, scaleY: 1, scaleZ: flicker }
        cores.add({ ...placement, colour: dimmed(tints.bright, calm) })
        halos.add({ ...placement, colour: dimmed(brightGold, calm) })
        kit.swaths.add({ pattern: 'cracks', x, z, y: 0.26, width: reach * 2, colour: tints.main, trim: brightGold, progress: 0.4 + spent, strength: 0.55 * calm * (1 - spent), isGrand: true, detail: yaw + 1 })
      })
    },
    clear: strikes.clear,
  }
}
