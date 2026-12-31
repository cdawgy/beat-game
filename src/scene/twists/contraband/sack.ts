import { Color, ConeGeometry, DoubleSide, Group, IcosahedronGeometry, Mesh, MeshBasicMaterial, RingGeometry } from 'three'
import { heroOf } from '../../../world/heroes'
import { sackSize, songsPerHorn } from '../../../world/twists/contraband/sack'
import type { ContrabandState } from '../../../world/twists/contraband/state'
import { currentSettings } from '../../../profile/profile'
import { createInstances } from '../../effects/instances'
import { createParticlePool } from '../../effects/particlePool'
import type { Frame } from '../../frame'
import { drape } from '../../terrain/drape'
import { groundHeight, hoverHeight } from '../../terrain/ground'
import { createHornGeometry, songColour } from './horn'

const hornsAbove = sackSize / songsPerHorn
const spacing = 0.75
const trailEvery = 0.05

export const createSack = () => {
  const cloth = new MeshBasicMaterial({ color: '#7a5a38' })
  const tie = new MeshBasicMaterial({ color: '#3a2a1a' })
  const bag = new Group().add(
    new Mesh(new IcosahedronGeometry(0.55, 0), cloth),
    new Mesh(new ConeGeometry(0.28, 0.45, 5).translate(0, 0.65, 0), cloth),
    new Mesh(new IcosahedronGeometry(0.14, 0).translate(0, 0.5, 0), tie),
  )
  const horns = createInstances(createHornGeometry(), new MeshBasicMaterial({ side: DoubleSide }), hornsAbove)
  const hemMaterial = drape(new MeshBasicMaterial({ transparent: true, depthWrite: false }))
  const hem = new Mesh(new RingGeometry(0.6, 1, 24).rotateX(-Math.PI / 2), hemMaterial)
  hem.position.y = 0.3
  hem.renderOrder = 5
  const trail = createParticlePool(70)
  const faint = new Color()
  let owed = 0

  return {
    group: new Group().add(bag, horns.mesh, hem, trail.mesh),
    update({ player, battle, elapsed, seconds, beatPulse, palette }: Frame, { sack }: ContrabandState) {
      const { x, z } = player.position
      const floor = heroOf(battle).hoverSeconds === null ? groundHeight(x, z) : hoverHeight(x, z)
      const share = sack / sackSize
      const isCalm = currentSettings().reducedMotion
      const behind = { x: x - Math.sin(player.facing) * 0.75, z: z - Math.cos(player.facing) * 0.75 }
      bag.visible = hem.visible = sack > 0
      bag.position.set(behind.x, floor + 1.35, behind.z)
      bag.rotation.y = player.facing
      bag.scale.setScalar(0.55 + share * 0.85)
      hem.position.set(x, 0.3, z)
      hem.scale.setScalar(1.1 + share * 2.1 + (isCalm ? 0 : beatPulse * share * 0.25))
      hemMaterial.color.copy(songColour(palette))
      hemMaterial.opacity = 0.15 + share * 0.4

      horns.begin()
      const count = Math.ceil(sack / songsPerHorn)
      for (let horn = 0; horn < count; horn++) {
        const filled = Math.min(1, (sack - horn * songsPerHorn) / songsPerHorn)
        horns.add({ x: x + (horn - (count - 1) / 2) * spacing, y: floor + 6.6 - groundHeight(x, z), z, yaw: isCalm ? 0 : elapsed, scaleX: 0.4 + filled * 0.25, colour: songColour(palette) })
      }
      horns.commit()

      const isFull = sack >= sackSize && Math.hypot(player.velocity.x, player.velocity.z) > 2
      owed = isFull && !isCalm ? owed + seconds : 0
      for (; owed >= trailEvery; owed -= trailEvery) {
        faint.copy(songColour(palette))
        trail.emit({ x: behind.x + Math.random() - 0.5, y: floor - groundHeight(x, z) + 0.6 + Math.random(), z: behind.z + Math.random() - 0.5, velocityX: 0, velocityY: 0.6, velocityZ: 0, life: 0.8, size: 0.35, from: faint })
      }
      trail.update(seconds)
    },
  }
}
