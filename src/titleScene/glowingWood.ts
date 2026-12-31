import { DynamicDrawUsage, Group, InstancedMesh, Mesh, MeshBasicMaterial, Object3D, OctahedronGeometry } from 'three'
import { sculpt, type Creature } from '../scene/creatures/creature'
import { wood } from '../scene/creatures/models/wood'
import { createSkins } from '../scene/creatures/skins'
import type { Placement } from '../scene/world/instances'
import { giantMushroom, smallMushrooms, twistedTree } from '../scene/world/props/woodProps'
import { between, createRandom, type Random } from '../scene/world/random'
import { spreadProp } from './meshes'

const reachAcross = 24
const reachBack = 20
const watcherCount = 24

const isInClearing = (x: number, z: number) => Math.abs(x) < 9.5 && z > -6

const thicket = (random: Random, count: number, size: [number, number]): Placement[] =>
  Array.from({ length: count * 3 }, () => ({ x: between(random, -reachAcross, reachAcross), z: between(random, -reachBack, 14) }))
    .filter(({ x, z }) => !isInClearing(x, z))
    .slice(0, count)
    .map((spot) => ({ ...spot, turn: random() * Math.PI * 2, size: between(random, ...size) }))

const lurkers: [Creature, number, number, number][] = [
  [wood.charger, 0.6, 3.5, -0.3],
  [wood.footman, -5.2, 5, 0.5],
  [wood.shooter, 5.6, 6.5, -0.6],
  [wood.swarmling, -2.6, 9, 0.2],
  [wood.swarmling, 3.3, 10, -0.2],
]

const createWatchers = (random: Random) => {
  const spots = Array.from({ length: watcherCount }, () => ({
    x: between(random, -17, 17),
    y: between(random, 0.8, 4.2),
    z: between(random, -12, 4),
    size: between(random, 0.13, 0.22),
    phase: random() * 20,
  }))
  const material = new MeshBasicMaterial({ fog: false })
  const mesh = new InstancedMesh(new OctahedronGeometry(1), material, spots.length * 2)
  mesh.instanceMatrix.setUsage(DynamicDrawUsage)
  mesh.frustumCulled = false
  const eye = new Object3D()
  const colour = material.color.clone()
  const hexes = ['#7dfcff', '#f08cff', '#ffd24a']
  spots.forEach((_, index) => [0, 1].forEach((side) => mesh.setColorAt(index * 2 + side, colour.set(hexes[index % hexes.length]).multiplyScalar(2.6))))

  return {
    mesh,
    update(elapsed: number) {
      spots.forEach(({ x, y, z, size, phase }, index) => {
        const isShut = (elapsed + phase) % (3 + (phase % 4)) < 0.14
        ;[-1, 1].forEach((side, sideIndex) => {
          eye.position.set(x + side * size * 1.7, y, z)
          eye.scale.set(size, isShut ? 0.01 : size * 0.6, size * 0.5)
          eye.rotation.z = side * 0.3
          eye.updateMatrix()
          mesh.setMatrixAt(index * 2 + sideIndex, eye.matrix)
        })
      })
      mesh.instanceMatrix.needsUpdate = true
    },
  }
}

export const createGlowingWood = () => {
  const random = createRandom(577)
  const group = new Group()
  const skins = createSkins()
  const watchers = createWatchers(random)
  group.add(
    spreadProp(twistedTree(), thicket(random, 52, [0.8, 1.45]), 1.5),
    spreadProp(giantMushroom('#b050e0'), thicket(random, 11, [0.8, 1.6]), 1.5),
    spreadProp(giantMushroom('#24c0b8'), thicket(random, 11, [0.8, 1.6]), 1.5),
    spreadProp(smallMushrooms('#2fd0c8'), thicket(random, 40, [1.5, 3]), 2.2),
    watchers.mesh,
  )
  const creatures = lurkers.map(([creature, x, z, turn]) => {
    const mesh = new Mesh(sculpt(creature), creature.isGhostly ? skins.ghostly : skins.solid)
    mesh.position.set(x, 0, z)
    mesh.rotation.y = turn
    mesh.scale.setScalar(1.7)
    return mesh
  })
  group.add(...creatures)

  return {
    group,
    update(elapsed: number, barPosition: number, beat: number) {
      watchers.update(elapsed)
      skins.uniforms.shine.value = 0.6 + beat * 0.7
      creatures.forEach((creature, index) => (creature.position.y = Math.abs(Math.sin(barPosition * Math.PI * 4 + index)) * 0.18))
    },
  }
}
