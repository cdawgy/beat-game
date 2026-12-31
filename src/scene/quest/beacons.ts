import { AdditiveBlending, ConeGeometry, Group, Mesh, MeshBasicMaterial } from 'three'
import { heightAt } from '../../world/mapOf'
import type { Beacon } from '../../world/quest'
import type { RealmMap } from '../../world/realmMap'
import type { Frame } from '../frame'
import { createParticlePool, type ParticlePool } from '../effects/particlePool'
import { glowing } from '../effects/materials'
import type { PropMaterials } from '../world/instances'
import { box, buildProp, gem, tube } from '../world/parts'
import { createGroundRing } from './groundRing'
import { createLightColumn } from './lightColumn'
import { standing, type QuestPiece } from './questPiece'

const bowlHeight = 2.7
const riseRate = 1.6
const tongues = [
  { hex: '#ff5a08', radius: 1.15, height: 4.4, opacity: 0.55, pace: 7 },
  { hex: '#ff9a10', radius: 0.8, height: 3.6, opacity: 0.7, pace: 11 },
  { hex: '#ffe27a', radius: 0.45, height: 2.6, opacity: 0.9, pace: 15 },
]
const sparkFrom = glowing('#ffc850', 1.6)
const sparkTo = glowing('#c83c00', 1)

const createBrazier = () =>
  buildProp([
    tube('#565c70', 1.5, 1.8, 0.5, [0, 0.25, 0], undefined, 8),
    tube('#6c7288', 0.6, 0.9, 1.6, [0, 1.2, 0], undefined, 8),
    tube('#8a90a8', 1.6, 0.8, 0.8, [0, 2.3, 0], undefined, 8),
    tube('#1c1418', 1.3, 1.3, 0.12, [0, 2.71, 0], undefined, 8),
    gem('#3a2418', [0.5, 0.35, 0.5], [0.3, 2.85, 0.1]),
    gem('#2a1a14', [0.45, 0.3, 0.45], [-0.45, 2.82, -0.2]),
    ...[0, 1, 2, 3].map((side) => box('#c8a050', [0.25, 0.9, 0.25], [Math.sin(side * 1.5708 + 0.785) * 1.45, 2.95, Math.cos(side * 1.5708 + 0.785) * 1.45])),
  ])

const createFlame = () => {
  const group = new Group()
  for (const { hex, radius, height, opacity } of tongues) {
    const material = new MeshBasicMaterial({ color: hex, transparent: true, opacity, blending: AdditiveBlending, depthWrite: false })
    group.add(new Mesh(new ConeGeometry(radius, height, 7, 1, true).translate(0, height / 2, 0), material))
  }
  group.position.y = bowlHeight
  return group
}

const createBeacon = (map: RealmMap, beacon: Beacon, materials: PropMaterials, sparks: ParticlePool) => {
  const { x, z } = beacon.position
  const floor = heightAt(map, beacon.position)
  const flame = createFlame()
  const column = createLightColumn('#8fd4ff', 1.1)
  const stand = new Group().add(standing(createBrazier(), materials), flame, column.mesh)
  stand.position.set(x, floor, z)
  const ring = createGroundRing('#ffb03a', x, z, beacon.radius)
  let burning = 0
  let owed = 0

  const throwSparks = (seconds: number) => {
    owed += seconds * 24 * burning
    for (; owed >= 1; owed--) {
      sparks.emit({ x: x + Math.random() - 0.5, y: bowlHeight + 1, z: z + Math.random() - 0.5, velocityX: (Math.random() - 0.5) * 3, velocityY: 4 + Math.random() * 5, velocityZ: (Math.random() - 0.5) * 3, life: 0.7 + Math.random() * 0.7, size: 0.3, from: sparkFrom, to: sparkTo })
    }
  }

  return {
    group: new Group().add(stand, ring.mesh),
    update({ elapsed, seconds, beatPulse }: Frame, state: Beacon) {
      const wanted = state.isLit ? 1 : state.isBurning ? 0.16 + state.charge * 0.24 : 0
      burning += (wanted - burning) * Math.min(1, seconds * riseRate * 2)
      flame.visible = burning > 0.02
      flame.children.forEach((tongue, index) => {
        const { pace } = tongues[index]
        const flicker = 1 + Math.sin(elapsed * pace + x) * 0.12 + Math.sin(elapsed * pace * 1.7) * 0.08
        tongue.scale.set(burning * (1 + beatPulse * 0.14), burning * flicker * (1 + beatPulse * 0.22), burning * (1 + beatPulse * 0.14))
        tongue.rotation.y = elapsed * pace * 0.2
      })
      throwSparks(seconds)
      ring.uniforms.filled.value = state.isLit ? 1 : state.charge
      ring.uniforms.brightness.value = state.isLit ? 0.3 : 0.8 + beatPulse * 0.35
      column.mesh.material.uniforms.colour.value.set(state.isLit ? '#ffa830' : '#8fd4ff')
      column.shine(0.34 + beatPulse * 0.14)
    },
  }
}

export const createBeacons = (map: RealmMap, beacons: Beacon[], materials: PropMaterials): QuestPiece => {
  const sparks = createParticlePool(160)
  const pieces = beacons.map((beacon) => createBeacon(map, beacon, materials, sparks))
  return {
    group: new Group().add(...pieces.map((piece) => piece.group), sparks.mesh),
    update(frame: Frame) {
      frame.battle.quest.beacons.forEach((beacon, index) => pieces[index]?.update(frame, beacon))
      sparks.update(frame.seconds)
    },
  }
}
