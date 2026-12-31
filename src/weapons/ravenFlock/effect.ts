import { BufferGeometry, ConeGeometry, Float32BufferAttribute, OctahedronGeometry } from 'three'
import type { CreateAttack } from '../../scene/effects/arsenal/kit'
import { between, calmFor, dimmed, flyersOf, happensThisFrame, nearnessOf, refill } from '../../scene/effects/arsenal/shared'
import { brightGold, gold, tintsOf } from '../../scene/effects/arsenal/tints'
import { joined, painted } from '../../scene/effects/geometry'
import { createInstances, yawTowards } from '../../scene/effects/instances'
import { glowing, glowMaterial, solidMaterial } from '../../scene/effects/materials'
import type { Flyer } from '../../world/state'

const capacity = 60
const flapSpeed = 21
const heightRate = 9
const plumage = '#2b2750'

const wingCorners = {
  shoulder: [0.08, 0, 0.42], elbow: [0.75, 0, 0.62], tip: [1.75, 0, 0.05], feather: [1.25, 0, -0.42], inner: [0.6, 0, -0.35], hip: [0.08, 0, -0.45],
}

const triangles = (...corners: number[][]) => {
  const geometry = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(corners.flat(), 3))
  geometry.computeVertexNormals()
  return geometry
}

const { shoulder, elbow, tip, feather, inner, hip } = wingCorners
const lower = ([x, y, z]: number[]) => [x * 0.94, y, z - 0.13]
const wingGeometry = () => painted(triangles(shoulder, elbow, inner, shoulder, inner, hip, elbow, tip, feather, elbow, feather, inner), plumage)
const wingEdgeGeometry = () => triangles(shoulder, elbow, lower(shoulder), elbow, lower(elbow), lower(shoulder), elbow, tip, lower(elbow), tip, lower(tip), lower(elbow))

const bodyGeometry = () =>
  joined(
    painted(new OctahedronGeometry(0.3).scale(0.85, 0.8, 2.3), plumage, 1.2),
    painted(new OctahedronGeometry(0.21), plumage, 1.5).translate(0, 0.12, 0.72),
    painted(new ConeGeometry(0.08, 0.34, 4).rotateX(Math.PI / 2), '#c9b26a').translate(0, 0.1, 1.02),
    painted(new ConeGeometry(0.34, 0.7, 3).rotateX(Math.PI / 2).scale(1, 0.2, 1), plumage).translate(0, 0, -0.85),
  )

export const createRavenFlock: CreateAttack = (kit) => {
  const tints = tintsOf('ravenFlock')
  const feathers = { from: glowing('#8f8bd8', 1.1), to: glowing('#1d1740', 1) }
  const solid = solidMaterial()
  solid.side = 2
  const edgeLight = glowMaterial()
  edgeLight.side = 2
  const bodies = createInstances(bodyGeometry(), solid, capacity)
  const wings = createInstances(wingGeometry(), solid, capacity * 2)
  const edges = createInstances(wingEdgeGeometry(), edgeLight, capacity * 2)
  const layers = [bodies, wings, edges]

  const shedFeather = ({ position, isEvolved }: Flyer, y: number) =>
    kit.sparks.emit({ x: position.x + between(-0.5, 0.5), y, z: position.z + between(-0.5, 0.5), velocityX: between(-1.5, 1.5), velocityY: -0.5, velocityZ: between(-1.5, 1.5), life: between(0.3, 0.6), size: between(0.16, 0.34), gravity: 2, drag: 1, from: isEvolved && Math.random() < 0.6 ? gold : feathers.from, to: feathers.to })

  const burstFeathers = (raven: Flyer, y: number) => {
    for (let feather = 0; feather < 7; feather++) {
      kit.sparks.emit({ ...raven.position, y, velocityX: between(-7, 7), velocityY: between(1, 6), velocityZ: between(-7, 7), life: between(0.25, 0.5), size: between(0.2, 0.42), gravity: 8, drag: 3, from: raven.isEvolved ? brightGold : tints.bright, to: feathers.to })
    }
  }

  const draw = (raven: Flyer, calm: number, seconds: number) => {
    const { position, heading, isEvolved, isReturning, age, struck } = raven
    const memory = kit.memoryOf(raven)
    const wantedHeight = isReturning ? 2.4 : 1.1 + nearnessOf(raven) * 2.2
    memory.height += (wantedHeight - memory.height) * (1 - Math.exp(-heightRate * seconds))
    if (struck.size > memory.strikes) burstFeathers(raven, memory.height)
    memory.strikes = struck.size
    const flap = Math.sin(age * flapSpeed + memory.seed * 6)
    const pose = { x: position.x, y: memory.height + flap * 0.12, z: position.z, yaw: yawTowards(heading), scaleX: raven.size * (isEvolved ? 1.05 : 0.85) }
    const pitch = isReturning ? -0.1 : (1 - nearnessOf(raven)) * 0.5
    bodies.add({ ...pose, pitch })
    for (const wing of [1, -1]) {
      const placement = { ...pose, pitch, roll: wing * (0.15 + flap * 0.75), scaleX: pose.scaleX * wing, scaleY: pose.scaleX, scaleZ: pose.scaleX }
      wings.add(placement)
      edges.add({ ...placement, y: placement.y + 0.03, colour: dimmed(isEvolved ? brightGold : tints.bright, calm) })
    }
    kit.trails.follow(raven, position.x, memory.height, position.z, { width: isEvolved ? 0.9 : 0.6, colour: dimmed(isEvolved && memory.seed < 0.4 ? gold : tints.soft, calm) })
    if (happensThisFrame((isEvolved ? 14 : 8) * calm, seconds)) shedFeather(raven, memory.height)
  }

  return {
    objects: layers.map((layer) => layer.mesh),
    update({ battle, seconds }) {
      const flock = flyersOf(battle, 'ravenFlock')
      const calm = calmFor(flock.length, 8)
      refill(layers, () => flock.forEach((raven) => draw(raven, calm, seconds)))
    },
  }
}
