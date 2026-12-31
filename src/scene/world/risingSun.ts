import { ConeGeometry, Group, IcosahedronGeometry, Mesh, MeshBasicMaterial, MeshLambertMaterial, Vector3 } from 'three'
import { heightAt } from '../../world/mapOf'
import { smoothstep } from '../../world/maths'
import type { RealmMap } from '../../world/realmMap'
import type { Rising } from '../looks/look'
import { glowing, glowMaterial } from '../effects/materials'
import { createPropMaterials, scatterProp } from './instances'
import { buildProp, rock } from './parts'

const sunRadius = 2.8
const craterNorth = 14
const riseNorthOfPlayer = 7.5
const riseHeight = 4.5
const rays = 12
const rimRocks = 16

const rimRock = () => buildProp([rock('#2a2430', [1.1, 0.7, 0.9], [0, 0.3, 0]), rock('#3a3040', [0.6, 0.45, 0.6], [0.8, 0.15, 0.4])])

export const createRisingSun = (map: RealmMap): Rising => {
  const bed = new Vector3(map.arena.position.x, 0, map.arena.position.z - craterNorth)
  bed.y = heightAt(map, bed)
  const crust = new MeshLambertMaterial({ color: '#1c1822', flatShading: true, transparent: true })
  const heart = new MeshBasicMaterial({ color: '#c88a14' })
  const crown = glowMaterial(0)
  crown.color.copy(glowing('#ff8a10', 1.15))
  const sun = new Group()
  sun.add(new Mesh(new IcosahedronGeometry(sunRadius * 0.9, 1), heart))
  const shell = new Group()
  const plates = new IcosahedronGeometry(sunRadius, 0)
  const places = plates.getAttribute('position')
  for (let corner = 0; corner < places.count; corner += 3) {
    const middle = new Vector3()
    for (let step = 0; step < 3; step++) middle.add(new Vector3().fromBufferAttribute(places, corner + step))
    middle.divideScalar(3)
    for (let step = 0; step < 3; step++) {
      const point = new Vector3().fromBufferAttribute(places, corner + step).lerp(middle, 0.1)
      places.setXYZ(corner + step, point.x, point.y, point.z)
    }
  }
  plates.computeVertexNormals()
  shell.add(new Mesh(plates, crust))
  sun.add(shell)
  const halo = new Group()
  for (let ray = 0; ray < rays; ray++) {
    const angle = (ray / rays) * Math.PI * 2
    const length = ray % 2 ? 2 : 3.2
    const spoke = new Mesh(new ConeGeometry(0.55, length, 4), crown)
    spoke.position.set(Math.sin(angle) * (sunRadius + 0.5 + length / 2), 0, Math.cos(angle) * (sunRadius + 0.5 + length / 2))
    spoke.rotation.set(Math.PI / 2, angle, 0, 'YXZ')
    halo.add(spoke)
  }
  sun.add(halo)
  const rim = scatterProp(rimRock(), createPropMaterials(), Array.from({ length: rimRocks }, (_, index) => {
    const angle = (index / rimRocks) * Math.PI * 2
    return { x: bed.x + Math.sin(angle) * (sunRadius + 1.6), y: bed.y, z: bed.z + Math.cos(angle) * (sunRadius + 1.6) * 0.8, turn: angle, size: 0.8 + (index % 3) * 0.2 }
  }))
  const resting = new Vector3(bed.x, bed.y - sunRadius * 0.55, bed.z)
  const risen = new Vector3()
  sun.position.copy(resting)
  const day = new MeshBasicMaterial({ color: '#ffe070' }).color
  const night = heart.color.clone()

  return {
    group: new Group().add(sun, rim),
    update({ player, elapsed, beatPulse }, share) {
      const lift = smoothstep(0, 1, share)
      risen.set(player.position.x, heightAt(map, player.position) + riseHeight, player.position.z - riseNorthOfPlayer)
      if (share > 0) sun.position.lerpVectors(resting, risen, lift)
      else sun.position.copy(resting)
      shell.scale.setScalar(1 + lift * 0.25)
      crust.opacity = 1 - lift
      shell.visible = lift < 0.99
      heart.color.lerpColors(night, day, lift)
      crown.opacity = lift * (0.75 + beatPulse * 0.2)
      halo.visible = lift > 0.01
      halo.rotation.y = elapsed * 0.15
      halo.position.y = -0.4
    },
  }
}
