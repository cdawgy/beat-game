import { BufferAttribute, BufferGeometry, DoubleSide, Group, MeshBasicMaterial, OctahedronGeometry } from 'three'
import { mapOf } from '../../../world/mapOf'
import type { Point } from '../../../world/maths'
import type { RealmMap } from '../../../world/realmMap'
import { leeReach } from '../../../world/twists/northernGale/lee'
import type { NorthernGaleState } from '../../../world/twists/northernGale/state'
import type { Frame } from '../../frame'
import { createInstances, yawTowards } from '../../effects/instances'
import { still } from './colours'
import { place } from './placing'

const mostPatches = 30
const flakesEach = 6
const sight = 38
const movedEnough = 6

const tongue = () => {
  const corners = [-0.5, 0, 0, 0.5, 0, 0, 0.34, 0, 0.7, 0, 0, 1, -0.34, 0, 0.7]
  const geometry = new BufferGeometry().setAttribute('position', new BufferAttribute(new Float32Array(corners), 3))
  geometry.setIndex([0, 2, 1, 0, 4, 2, 4, 3, 2])
  return geometry
}

export const createShelter = () => {
  const patches = createInstances(tongue(), new MeshBasicMaterial({ transparent: true, opacity: 0.28, depthWrite: false, side: DoubleSide }), mostPatches)
  const flakes = createInstances(new OctahedronGeometry(0.13), new MeshBasicMaterial(), mostPatches * flakesEach)
  patches.mesh.renderOrder = 2
  const near = new Float32Array(mostPatches * 3)
  let count = 0
  const from = { x: Infinity, z: Infinity }
  const toward = { x: 0, z: 0 }
  let shownMap: RealmMap | undefined

  const find = (map: RealmMap, player: Point, heading: Point) => {
    count = 0
    for (const { position, radius } of map.obstacles) {
      if (count >= mostPatches || radius < 1 || Math.abs(position.x - player.x) > sight || Math.abs(position.z - player.z) > sight) continue
      near[count * 3] = position.x
      near[count * 3 + 1] = position.z
      near[count * 3 + 2] = radius
      count += 1
    }
    const yaw = yawTowards(heading)
    patches.begin()
    for (let index = 0; index < count; index++) {
      const radius = near[index * 3 + 2]
      patches.add(place(near[index * 3] + heading.x * radius * 0.6, 0.14, near[index * 3 + 1] + heading.z * radius * 0.6, yaw, radius * 2 + 1.2, 1, leeReach, still))
    }
    patches.commit()
  }

  return {
    group: new Group().add(patches.mesh, flakes.mesh),
    update(state: NorthernGaleState, frame: Frame, isCalm: boolean) {
      const phase = state.clock.phase?.name
      const isShown = state.strength > 0 || phase === 'build'
      patches.mesh.visible = isShown && count > 0
      flakes.begin()
      if (isShown) {
        const map = mapOf(frame.battle)
        const { position } = frame.player
        const heading = phase === 'build' ? state.nextHeading : state.heading
        if (map !== shownMap || heading.x !== toward.x || heading.z !== toward.z || Math.hypot(position.x - from.x, position.z - from.z) > movedEnough) {
          shownMap = map
          Object.assign(toward, heading)
          Object.assign(from, position)
          find(map, position, heading)
          patches.mesh.visible = count > 0
        }
        for (let index = 0; index < count; index++) {
          const radius = near[index * 3 + 2]
          for (let flake = 0; flake < flakesEach; flake++) {
            const share = (flake + 0.5) / flakesEach
            const aside = ((flake % 3) - 1) * radius * 0.7 * (1 - share * 0.5)
            const along = radius + share * (leeReach - radius)
            const sink = isCalm ? 0 : (((frame.elapsed * 0.4 + share * 3 + index) % 1) + 1) % 1
            flakes.add(place(near[index * 3] + toward.x * along + toward.z * aside, 0.2 + (isCalm ? 0 : (1 - sink) * 1.6), near[index * 3 + 1] + toward.z * along - toward.x * aside, 0, 1, 1, 1, still))
          }
        }
      }
      flakes.commit()
    },
  }
}
