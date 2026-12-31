import { AdditiveBlending, Color, Group, Mesh, MeshBasicMaterial, SphereGeometry } from 'three'
import { heightAt } from '../../world/mapOf'
import type { Point } from '../../world/maths'
import type { Wisp } from '../../world/quest'
import type { RealmMap } from '../../world/realmMap'
import type { Frame } from '../frame'
import { glowing } from '../effects/materials'
import { createParticlePool } from '../effects/particlePool'
import { groundHeight } from '../terrain/ground'
import type { PropMaterials } from '../world/instances'
import { buildProp, gem, glow, rock } from '../world/parts'
import { createGroundRing } from './groundRing'
import { createLightColumn } from './lightColumn'
import { standing, type QuestPiece } from './questPiece'

const hover = 2.2
const restReach = 3.4
const layers = [
  { hex: '#f4ffff', radius: 0.42, opacity: 1 },
  { hex: '#6ffff0', radius: 0.8, opacity: 0.45 },
  { hex: '#3a9aff', radius: 1.5, opacity: 0.16 },
]
const trailFrom = glowing('#9ffff4', 1.4)
const trailTo = glowing('#5a3cff', 0.7)
const dimColour = new Color('#3a4a80')
const brightColour = new Color('#8ffff0')

const createRestingStones = () =>
  buildProp(
    [0, 1, 2, 3, 4, 5].flatMap((index) => {
      const angle = (index / 6) * Math.PI * 2
      const x = Math.sin(angle) * restReach
      const z = Math.cos(angle) * restReach
      return [rock('#56648c', [0.45, 0.8, 0.4], [x, 0.5, z], [0, angle, 0.1]), glow(gem('#70ffe8', [0.14, 0.3, 0.14], [x, 1.6, z]))]
    }),
  )

const createRestingPlace = (map: RealmMap, place: Point, materials: PropMaterials) => {
  const stones = standing(createRestingStones(), materials)
  stones.position.set(place.x, heightAt(map, place), place.z)
  const column = createLightColumn('#70ffe8', 1.3)
  column.mesh.position.copy(stones.position)
  const ring = createGroundRing('#70ffe8', place.x, place.z, restReach + 0.6)
  return { group: new Group().add(stones, column.mesh, ring.mesh), column, ring }
}

const createSpirit = () => {
  const materials = layers.map(({ hex, opacity }) => new MeshBasicMaterial({ color: hex, transparent: true, opacity, blending: AdditiveBlending, depthWrite: false }))
  const group = new Group().add(...layers.map(({ radius }, index) => new Mesh(new SphereGeometry(radius, 14, 10), materials[index])))
  const motes = [0, 1, 2].map(() => new Mesh(new SphereGeometry(0.13, 8, 6), materials[0]))
  group.add(...motes)
  return { group, materials, motes }
}

export const createWisp = (map: RealmMap, wisp: Wisp, materials: PropMaterials): QuestPiece => {
  const places = wisp.restingPlaces.map((place) => createRestingPlace(map, place, materials))
  const spirit = createSpirit()
  const column = createLightColumn('#9ffff4', 0.8)
  const pool = createGroundRing('#5affe0', wisp.position.x, wisp.position.z, 3.2)
  const trail = createParticlePool(220)
  let height = heightAt(map, wisp.position)
  let owed = 0

  const leaveTrail = ({ x, z }: Point, y: number, seconds: number, share: number) => {
    owed += seconds * (14 + share * 30)
    for (; owed >= 1; owed--) {
      trail.emit({ x: x + (Math.random() - 0.5) * 0.5, y: y - groundHeight(x, z) + (Math.random() - 0.5) * 0.4, z: z + (Math.random() - 0.5) * 0.5, velocityX: (Math.random() - 0.5) * 0.8, velocityY: -0.2 + Math.random() * 0.8, velocityZ: (Math.random() - 0.5) * 0.8, life: 0.7 + share * 0.8, size: 0.16 + share * 0.2, from: trailFrom, to: trailTo })
    }
  }

  return {
    group: new Group().add(...places.map((place) => place.group), spirit.group, column.mesh, pool.mesh, trail.mesh),
    update({ battle, elapsed, seconds, beatPulse }: Frame) {
      const { quest } = battle
      const state = quest.wisp
      if (!state) return
      const share = Math.max(0, Math.min(1, state.health / state.fullHealth))
      const strength = state.isWaiting ? 0.45 + Math.sin(elapsed * 2) * 0.1 : 0.3 + share * 0.7
      const { x, z } = state.position
      height += (groundHeight(x, z) - height) * Math.min(1, seconds * 6)
      const y = height + (state.isWaiting ? 1.3 : hover) + Math.sin(elapsed * 2.4) * 0.3 + beatPulse * 0.3
      spirit.group.position.set(x, y, z)
      spirit.group.scale.setScalar((0.7 + share * 0.45) * (1 + beatPulse * 0.18))
      spirit.materials.forEach((material, index) => {
        material.color.set(layers[index].hex).lerp(dimColour, 1 - strength)
        material.opacity = layers[index].opacity * (0.35 + strength * 0.65)
      })
      spirit.motes.forEach((mote, index) => {
        const angle = elapsed * 3 + (index * Math.PI * 2) / 3
        mote.position.set(Math.sin(angle) * 1.1, Math.sin(angle * 1.7) * 0.4, Math.cos(angle) * 1.1)
      })
      if (!quest.isComplete) leaveTrail(state.position, y, seconds, share)
      column.mesh.position.set(x, height, z)
      column.shine(0.14 + strength * 0.3, brightColour)
      pool.mesh.position.set(x, 0.3, z)
      pool.uniforms.brightness.value = strength * (0.55 + beatPulse * 0.35)
      pool.uniforms.filled.value = share
      places.forEach((place, index) => {
        const isNext = index === state.nextPlace && !quest.isComplete
        const isReached = index < state.nextPlace || quest.isComplete
        place.column.shine(isNext ? 0.38 + beatPulse * 0.14 : isReached ? 0.1 : 0.14)
        place.ring.uniforms.filled.value = isReached ? 1 : 0
        place.ring.uniforms.brightness.value = isNext ? 0.8 + beatPulse * 0.3 : 0.35
      })
      trail.update(seconds)
    },
  }
}
