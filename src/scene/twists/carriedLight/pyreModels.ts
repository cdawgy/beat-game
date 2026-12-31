import { ConeGeometry, Group, Mesh, OctahedronGeometry } from 'three'
import { barsToLight, reachOfPyre } from '../../../world/carriedLight/tendPyres'
import { isOfThisStage } from '../../../world/carriedLight/light'
import type { CarriedLightState, Pyre } from '../../../world/carriedLight/state'
import { currentSettings } from '../../../profile/profile'
import { heightAt } from '../../../world/mapOf'
import type { RealmMap } from '../../../world/realmMap'
import type { BattleEvents } from '../../../world/state'
import { createParticlePool } from '../../effects/particlePool'
import { glowing, glowMaterial } from '../../effects/materials'
import type { Frame } from '../../frame'
import { createGroundRing } from '../../quest/groundRing'
import { standing } from '../../quest/questPiece'
import { createPropMaterials, type PropMaterials } from '../../world/instances'
import { box, buildProp, gem, tube } from '../../world/parts'

const bowlHeight = 1.9
const greatSize = 2
const kindleRate = 3
const glintHeight = 3.3
const snuffFlickers = 4
const sparkFrom = glowing('#ffc850', 1.8)
const sparkTo = glowing('#c83c00', 1)
const smoke = glowing('#8a90b8', 0.8)

export const flameTongues = [
  { hex: '#ff5a08', radius: 0.8, height: 2.6, opacity: 0.6, pace: 7 },
  { hex: '#ff9a10', radius: 0.55, height: 2.1, opacity: 0.75, pace: 11 },
  { hex: '#ffe27a', radius: 0.3, height: 1.5, opacity: 0.9, pace: 15 },
]

export const createFlame = () => {
  const group = new Group()
  for (const { hex, radius, height, opacity } of flameTongues) {
    const material = glowMaterial(opacity)
    material.color.set(hex)
    group.add(new Mesh(new ConeGeometry(radius, height, 6, 1, true).translate(0, height / 2, 0), material))
  }
  return group
}

export const flicker = (flame: Group, size: number, elapsed: number, seed: number, beatPulse: number) => {
  const isStill = currentSettings().reducedMotion
  flame.visible = size > 0.02
  flame.children.forEach((tongue, index) => {
    const { pace } = flameTongues[index]
    const waver = isStill ? 1 : 1 + Math.sin(elapsed * pace + seed) * 0.12 + Math.sin(elapsed * pace * 1.7) * 0.08
    tongue.scale.set(size * (1 + beatPulse * 0.12), size * waver * (1 + beatPulse * 0.2), size * (1 + beatPulse * 0.12))
  })
}

const createBowl = () =>
  buildProp([
    tube('#4c4a5e', 0.9, 1.15, 0.35, [0, 0.18, 0], undefined, 7),
    tube('#5e5c72', 0.35, 0.55, 1.1, [0, 0.9, 0], undefined, 7),
    tube('#7a7890', 1, 0.5, 0.5, [0, 1.65, 0], undefined, 7),
    tube('#161016', 0.82, 0.82, 0.1, [0, 1.92, 0], undefined, 7),
    gem('#3a2418', [0.3, 0.22, 0.3], [0.2, 2, 0.05]),
    ...[0, 1, 2].map((side) => box('#b89048', [0.16, 0.6, 0.16], [Math.sin(side * 2.094) * 0.9, 2.05, Math.cos(side * 2.094) * 0.9])),
  ])

const createPyre = (map: RealmMap, pyre: Pyre, materials: PropMaterials) => {
  const { x, z } = pyre.position
  const size = pyre.kind === 'great' ? greatSize : 1
  const stand = standing(createBowl(), materials)
  stand.scale.setScalar(size)
  const flame = createFlame()
  flame.position.y = bowlHeight * size
  const glint = new Mesh(new OctahedronGeometry(0.3), glowMaterial(0.8))
  glint.material.color.copy(glowing(pyre.kind === 'great' ? '#ffd070' : '#8fb8ff', 1.3))
  const spot = new Group().add(stand, flame, glint)
  spot.position.set(x, heightAt(map, pyre.position), z)
  const ring = createGroundRing('#ffb03a', x, z, reachOfPyre[pyre.kind])
  let burning = pyre.isLit ? 1 : 0

  return {
    pyre,
    group: new Group().add(spot, ring.mesh),
    update({ battle, elapsed, seconds, barPosition, beatPulse }: Frame, isSnuffing: boolean) {
      const isHere = isOfThisStage(battle, pyre) || pyre.kind !== 'arena'
      const wanted = pyre.isLit ? 1 : pyre.charge * 0.5
      burning += (wanted - burning) * Math.min(1, seconds * kindleRate)
      const guttering = isSnuffing && !currentSettings().reducedMotion ? 0.65 + 0.35 * Math.sin(barPosition * snuffFlickers * Math.PI * 2) : isSnuffing ? 0.6 : 1
      flicker(flame, burning * guttering * size, elapsed, x, beatPulse)
      glint.visible = !pyre.isLit
      glint.position.y = glintHeight * size
      glint.rotation.y = elapsed
      glint.scale.setScalar(size * (0.8 + beatPulse * 0.5))
      ring.mesh.visible = isHere && (!pyre.isLit || isSnuffing)
      ring.uniforms.filled.value = isSnuffing ? guttering : pyre.charge
      ring.uniforms.brightness.value = pyre.charge > 0 ? 0.9 + beatPulse * 0.35 : 0.3 + barsToLight[pyre.kind] * 0.05
    },
  }
}

export const createPyres = (map: RealmMap, state: CarriedLightState) => {
  const materials = createPropMaterials()
  const pieces = state.pyres.map((pyre) => createPyre(map, pyre, materials))
  const sparks = createParticlePool(160)
  const group = new Group().add(...pieces.map((piece) => piece.group), sparks.mesh)

  const burst = (x: number, z: number, isOut: boolean) => {
    for (let spark = 0; spark < 30; spark++) {
      const angle = Math.random() * Math.PI * 2
      const speed = 1 + Math.random() * 4
      sparks.emit({ x, y: bowlHeight + 0.5, z, velocityX: Math.sin(angle) * speed, velocityY: 3 + Math.random() * 6, velocityZ: Math.cos(angle) * speed, gravity: isOut ? -1 : 6, life: 0.7 + Math.random() * 0.8, size: 0.35, from: isOut ? smoke : sparkFrom, to: isOut ? smoke : sparkTo })
    }
  }

  return {
    group,
    react(events: BattleEvents) {
      for (const { kind, position } of events.twist) if (position && (kind === 'pyreLit' || kind === 'pyreOut')) burst(position.x, position.z, kind === 'pyreOut')
    },
    update(frame: Frame, current: CarriedLightState) {
      materials.glow.color.setScalar(0.85 + frame.beatPulse * 0.5)
      pieces.forEach((piece, index) => piece.update(frame, current.snuffing?.pyre === index))
      sparks.update(frame.seconds)
    },
  }
}
