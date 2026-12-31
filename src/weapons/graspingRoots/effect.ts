import { Color, ConeGeometry, CylinderGeometry, OctahedronGeometry } from 'three'
import type { CreateAttack } from '../../scene/effects/arsenal/kit'
import { between, calmFor, happensThisFrame, madeBy, overshoot, placedOf, refill } from '../../scene/effects/arsenal/shared'
import { brightGold, gold, tintsOf } from '../../scene/effects/arsenal/tints'
import { joined, painted } from '../../scene/effects/geometry'
import { createInstances } from '../../scene/effects/instances'
import { glowing, glowMaterial, solidMaterial } from '../../scene/effects/materials'
import type { Placed } from '../../world/state'

const capacity = 220
const rootHeight = 3
const sproutBars = 0.07
const witherSeconds = 0.3
const outerRoots = 9
const innerRoots = 5
const soil = new Color('#1c130a')

const bentRoot = () => {
  const root = new CylinderGeometry(0.03, 0.3, rootHeight, 5, 7).translate(0, rootHeight / 2, 0)
  const thorns = [0.8, 1.35, 1.9, 2.35].map((height, index) => new ConeGeometry(0.09, 0.42, 4).rotateZ(index % 2 ? 1.3 : -1.3).translate(index % 2 ? -0.26 : 0.26, height, 0))
  const whole = joined(painted(root, '#6b4a2a'), ...thorns.map((thorn) => painted(thorn, '#b7d977')))
  const places = whole.getAttribute('position')
  const colours = whole.getAttribute('color')
  for (let vertex = 0; vertex < places.count; vertex++) {
    const share = Math.max(0, places.getY(vertex)) / rootHeight
    places.setZ(vertex, places.getZ(vertex) - share * share * 1.9)
    places.setX(vertex, places.getX(vertex) + Math.sin(share * 5) * 0.22)
    places.setY(vertex, places.getY(vertex) - share ** 3 * 0.7)
    const facet = 0.75 + (Math.floor(vertex / 3) % 4) * 0.14
    colours.setXYZ(vertex, colours.getX(vertex) * facet * (1 - share * 0.35), colours.getY(vertex) * facet * (1 + share * 0.9), colours.getZ(vertex) * facet)
  }
  return whole
}

export const createGraspingRoots: CreateAttack = (kit) => {
  const tints = tintsOf('graspingRoots')
  const bark = glowing('#ffffff', 0.95)
  const goldenBark = glowing('#ffdf8a', 1.2)
  const earth = { from: glowing('#8a6236', 0.8), to: glowing('#1f140a', 1) }
  const roots = createInstances(bentRoot(), solidMaterial(), capacity)
  const buds = createInstances(new OctahedronGeometry(0.2).scale(1, 1.5, 1), glowMaterial(), capacity)
  const layers = [roots, buds]

  const drawRoot = (patch: Placed, isEvolved: boolean, root: number, grown: number, beatPulse: number, seed: number) => {
    const { position, radius, age } = patch
    const isInner = root >= outerRoots
    const angle = (root / (isInner ? innerRoots : outerRoots)) * Math.PI * 2 + seed * 6 + (isInner ? 0.4 : 0)
    const reach = radius * (isInner ? 0.34 : 0.86)
    const variety = 0.8 + ((root * 37 + Math.floor(seed * 100)) % 10) / 22
    const tall = grown * variety * (isInner ? (isEvolved ? 1.7 : 1.15) : 0.9) * Math.min(1.35, 0.6 + radius * 0.16)
    const girth = Math.min(1, grown) * (isEvolved ? 1.2 : 1)
    const place = { x: position.x + Math.sin(angle) * reach, z: position.z + Math.cos(angle) * reach }
    const sway = Math.sin(age * 5 + root) * 0.06 - beatPulse * 0.1
    roots.add({ ...place, y: -0.1, yaw: angle, pitch: sway, scaleX: girth, scaleY: tall, scaleZ: girth * (isInner && isEvolved ? 0.4 : 1), colour: isEvolved ? goldenBark : bark })
    if (isInner ? root > outerRoots : !isEvolved && root % 3) return
    const lean = girth * (isInner && isEvolved ? 0.76 : 1.9)
    buds.add({ x: place.x - Math.sin(angle) * lean, y: 2.25 * tall, z: place.z - Math.cos(angle) * lean, yaw: age * 2, scaleX: (isEvolved && isInner ? 1.5 : 1) * girth * (1 + beatPulse * 0.5), colour: isEvolved ? gold : tints.main })
  }

  const draw = (patch: Placed, isEvolved: boolean, calm: number, barPosition: number, beatPulse: number, seconds: number) => {
    const { position, radius, secondsLeft, startsAtBar } = patch
    const { seed } = kit.memoryOf(patch)
    const sprouted = (barPosition - startsAtBar) / sproutBars
    const withering = Math.min(1, Math.max(0, secondsLeft / witherSeconds))
    const isRising = sprouted > 0
    kit.shades.add({ pattern: 'pool', ...position, y: 0.16, width: radius * 2.1, colour: soil, strength: (isRising ? 0.5 : 0.25) * withering, clock: seed * 9 })
    kit.swaths.add({ pattern: 'cracks', ...position, y: 0.22, width: radius * 2.5, colour: tints.main, trim: gold, progress: isRising ? 1.1 : 0.6, strength: (0.5 + beatPulse * 0.45) * withering * calm, isGrand: isEvolved, detail: seed })
    if (!isRising) return
    const grown = overshoot(Math.min(1, sprouted)) * withering
    for (let root = 0; root < outerRoots + innerRoots; root++) drawRoot(patch, isEvolved, root, grown, beatPulse, seed)
    if (happensThisFrame(isEvolved ? 14 : 5, seconds)) {
      kit.sparks.emit({ x: position.x + between(-1, 1) * radius, y: between(0.5, 2.5), z: position.z + between(-1, 1) * radius, velocityX: between(-0.6, 0.6), velocityY: between(0.8, 2), velocityZ: between(-0.6, 0.6), life: between(0.6, 1), size: between(0.14, 0.3), from: isEvolved ? gold : tints.bright, to: tints.faint })
    }
  }

  return {
    objects: layers.map((layer) => layer.mesh),
    react(events) {
      for (const { position, radius, isEvolved } of madeBy(events.blasts, 'graspingRoots')) {
        kit.flashLight.flash(position.x, position.z, tints.soft)
        for (let clod = 0; clod < 26; clod++) {
          const angle = Math.random() * Math.PI * 2
          const isLeaf = clod % 3 === 0
          kit.sparks.emit({ x: position.x + Math.sin(angle) * radius * between(0.3, 0.9), y: 0.3, z: position.z + Math.cos(angle) * radius * between(0.3, 0.9), velocityX: Math.sin(angle) * between(1, 5), velocityY: between(5, 12), velocityZ: Math.cos(angle) * between(1, 5), life: between(0.35, 0.65), size: between(0.2, 0.5), gravity: 26, from: isLeaf ? (isEvolved ? brightGold : tints.bright) : earth.from, to: isLeaf ? tints.faint : earth.to })
        }
      }
    },
    update: ({ battle, barPosition, beatPulse, seconds }) => refill(layers, () => {
        const patches = placedOf(battle, 'graspingRoots')
        patches.forEach((patch) => draw(patch, battle.evolved.includes('graspingRoots'), calmFor(patches.length, 3), barPosition, beatPulse, seconds))
      }),
  }
}
