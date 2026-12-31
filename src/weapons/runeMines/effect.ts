import { Color, CylinderGeometry, Float32BufferAttribute, OctahedronGeometry } from 'three'
import type { CreateAttack } from '../../scene/effects/arsenal/kit'
import { createMoments } from '../../scene/effects/arsenal/moments'
import { between, calmFor, dimmed, easeOut, madeBy, placedOf, refill } from '../../scene/effects/arsenal/shared'
import { brightGold, gold, tintsOf } from '../../scene/effects/arsenal/tints'
import { facetShaded } from '../../scene/effects/geometry'
import { createInstances, yawTowards } from '../../scene/effects/instances'
import { glowing, glowMaterial, solidMaterial } from '../../scene/effects/materials'
import { distanceBetween, headingBetween } from '../../world/maths'
import type { Blast, Enemy, Placed } from '../../world/state'

const capacity = 60
const plateWidth = 3
const armingBars = 0.125
const tripShare = 0.65
const burstSeconds = 0.5
const leyReach = 2.4
const mostLeyLines = 40
const coveredReach = 0.6
const shardsPerBlast = 26
const slate = new Color('#140a10')

const fadingColumn = () => {
  const column = new CylinderGeometry(1.15, 0.8, 1, 6, 6, true).translate(0, 0.5, 0)
  const places = column.getAttribute('position')
  const shades = Array.from({ length: places.count }, (_, vertex) => (1 - places.getY(vertex)) ** 1.8)
  return column.setAttribute('color', new Float32BufferAttribute(shades.flatMap((shade) => [shade, shade, shade]), 3))
}

export const createRuneMines: CreateAttack = (kit) => {
  const tints = tintsOf('runeMines')
  const stone = glowing('#ff9a68', 1.1)
  const goldenStone = glowing('#ffd98a', 1.4)
  const stones = createInstances(facetShaded(new OctahedronGeometry(0.34).scale(0.8, 1.5, 0.8)), solidMaterial(), capacity)
  const columns = createInstances(fadingColumn(), Object.assign(glowMaterial(0.45), { side: 2, vertexColors: true }), 80)
  const layers = [stones, columns]
  const bursts = createMoments<Blast>(40)

  const draw = ({ position, startsAtBar, isEvolved, age, radius, secondsLeft }: Placed, enemies: Enemy[], barPosition: number, beatPulse: number) => {
    const arming = Math.min(1, Math.max(0, 1 - (startsAtBar - barPosition) / armingBars))
    const isTripped = arming >= 1 && enemies.some((enemy) => distanceBetween(enemy.position, position) < radius * tripShare)
    const alarm = isTripped ? 0.5 + 0.5 * Math.sin(age * 55) : 0
    const settled = Math.min(1, age * 7, secondsLeft * 2)
    const width = plateWidth * settled * (1 + alarm * 0.25) * Math.min(1.35, 0.7 + radius * 0.1)
    kit.shades.add({ pattern: 'pool', ...position, y: 0.16, width: width * 1.02, colour: slate, strength: 0.6, detail: 0 })
    kit.swaths.add({ pattern: 'rune', ...position, y: 0.22, width, colour: tints.main, trim: gold, strength: 0.35 + arming * (0.4 + beatPulse * 0.4) + alarm * 0.5, isGrand: isEvolved, clock: age * (isTripped ? 6 : 1), detail: arming })
    stones.add({ x: position.x, y: 0.75 + arming * 0.55 + Math.sin(age * 3) * 0.08 + beatPulse * 0.18, z: position.z, yaw: age * (isTripped ? 20 : 2), scaleX: settled * (0.7 + arming * 0.35 + alarm * 0.4), colour: isEvolved ? goldenStone : stone })
  }

  const isCovered = (mine: Placed, index: number, mines: Placed[]) => mines.some((other, later) => later > index && distanceBetween(other.position, mine.position) < coveredReach)

  const drawLeyLines = (mines: Placed[], beatPulse: number) => {
    let lines = 0
    for (let first = 0; first < mines.length; first++) {
      for (let second = first + 1; second < mines.length; second++) {
        const [from, to] = [mines[first].position, mines[second].position]
        const apart = distanceBetween(from, to)
        if (!mines[first].isEvolved || apart > leyReach * mines[first].radius || lines++ > mostLeyLines) continue
        const heading = headingBetween(from, to)
        kit.swaths.add({ pattern: 'beam', x: (from.x + to.x) / 2, z: (from.z + to.z) / 2, y: 0.2, yaw: yawTowards(heading), width: 0.9, length: apart, colour: gold, progress: 0.5, strength: 0.25 + beatPulse * 0.4, clock: kit.clock * 0.6 })
      }
    }
  }

  const explode = ({ position, radius, isEvolved }: Blast, shards: number) => {
    kit.flashLight.flash(position.x, position.z, tints.main)
    for (let shard = 0; shard < shards; shard++) {
      const angle = (shard / shards) * Math.PI * 2
      const isRim = shard % 2 === 0
      const pace = radius * (isRim ? 4.6 : between(0.5, 2))
      kit.sparks.emit({ ...position, y: 0.6, velocityX: Math.sin(angle) * pace, velocityY: isRim ? between(1, 3) : between(9, 20), velocityZ: Math.cos(angle) * pace, life: between(0.3, 0.6), size: between(0.22, 0.5), gravity: isRim ? 5 : 26, drag: isRim ? 4 : 1, from: isEvolved && shard % 3 === 0 ? brightGold : tints.bright, to: tints.faint })
    }
  }

  const drawBurst = ({ position, radius, isEvolved }: Blast, spent: number) => {
    const calm = calmFor(bursts.countActive(), 2)
    const spread = easeOut(Math.min(1, spent * 1.8))
    kit.swaths.add({ pattern: 'rune', ...position, y: 0.27, width: radius * 2.2 * (0.3 + spread * 0.7), colour: tints.bright, trim: brightGold, strength: 1.1 * calm * (1 - spent) ** 1.5, isGrand: isEvolved, clock: spent * 3 })
    const tall = 9 * easeOut(Math.min(1, spent * 2))
    columns.add({ ...position, y: 0, yaw: spent * 2, scaleX: radius * 0.34 * (1 - spent), scaleY: tall, scaleZ: radius * 0.34 * (1 - spent), colour: dimmed(isEvolved ? brightGold : tints.bright, calm) })
    columns.add({ ...position, y: 0, yaw: -spent * 2, scaleX: radius * 0.6 * (1 - spent), scaleY: tall * 0.5, scaleZ: radius * 0.6 * (1 - spent), colour: dimmed(tints.main, calm) })
  }

  return {
    objects: layers.map((layer) => layer.mesh),
    react(events) {
      const blasts = madeBy(events.blasts, 'runeMines')
      const shards = Math.ceil(shardsPerBlast * calmFor(blasts.length, 2))
      for (const blast of blasts) {
        bursts.start(blast, burstSeconds)
        explode(blast, shards)
      }
    },
    update: ({ battle, barPosition, beatPulse, seconds }) =>
      refill(layers, () => {
        const mines = placedOf(battle, 'runeMines').filter((mine, index, all) => !isCovered(mine, index, all))
        mines.forEach((mine) => draw(mine, battle.enemies, barPosition, beatPulse))
        drawLeyLines(mines, beatPulse)
        bursts.each(seconds, drawBurst)
      }),
    clear: bursts.clear,
  }
}
