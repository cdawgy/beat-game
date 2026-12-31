import { BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Group, MeshBasicMaterial } from 'three'
import { alongBandsAt, bandAt, bandWidth, bendAt, sideOfBand } from '../../../world/coils/bands'
import { bandCarrying, wheelBoundary } from '../../../world/coils/flow'
import { coilsOf, type CoilsState } from '../../../world/coils/state'
import { turningAt, type Turning } from '../../../world/coils/turning'
import { kindAt, mapOf } from '../../../world/mapOf'
import { distanceBetween, type Point } from '../../../world/maths'
import { currentRealm } from '../../../world/progress'
import type { Battle } from '../../../world/state'
import { createInstances, yawTowards } from '../../effects/instances'
import type { Frame } from '../../frame'
import { drape } from '../../terrain/drape'
import { scaleColours, usualScaleColour } from './colours'

const capacity = 240
const spacing = 6
const lanes = [{ across: bandWidth * 0.25, shift: 0 }, { across: bandWidth * 0.75, shift: spacing / 2 }]
const reach = { sideways: 42, north: 38, south: 24 }
const calmBeforeCorridor = 4
const cellMargin = 1
const wheelRings = [5, 9, 12, 16, 20, 24]
const wheelHubReach = 6
const lift = 0.16
const rimGrowth = 1.35

const createScaleShape = () => {
  const [tip, right, rightHeel, notch, leftHeel, left] = [[0, 0, 1.1], [0.75, 0, -0.1], [0.55, 0, -0.75], [0, 0, -0.2], [-0.55, 0, -0.75], [-0.75, 0, -0.1]]
  const corners = [tip, right, notch, right, rightHeel, notch, tip, notch, left, left, notch, leftHeel]
  return new BufferGeometry().setAttribute('position', new Float32BufferAttribute(corners.flat(), 3))
}

const createSheet = (opacity: number, order: number) => {
  const material = drape(new MeshBasicMaterial({ transparent: true, opacity, depthWrite: false, side: DoubleSide, fog: false }))
  const sheet = createInstances(createScaleShape(), material, capacity, true)
  sheet.mesh.renderOrder = order
  return sheet
}

export const createGroundScales = () => {
  const rims = createSheet(0.4, 2)
  const scales = createSheet(0.8, 3)
  const rimColour = new Color('#140c10')
  const colour = new Color()
  let size = 1
  let stretch = 1

  const place = ({ x, z }: Point, heading: Point) => {
    const yaw = yawTowards(heading)
    scales.add({ x, z, y: lift + 0.02, yaw, scaleX: size, scaleZ: size * stretch, colour })
    rims.add({ x, z, y: lift, yaw, scaleX: size * rimGrowth, scaleZ: size * stretch * rimGrowth, colour: rimColour })
  }

  const isBare = (battle: Battle, point: Point) => {
    const map = mapOf(battle)
    const cell = battle.captive?.cell
    const kind = kindAt(map, point)
    return (
      kind !== 'mountain' && kind !== 'deepWater' &&
      point.z > map.corridorEntrance.z + calmBeforeCorridor &&
      !(cell && distanceBetween(cell.centre, point) < cell.radius + cellMargin)
    )
  }

  const layBands = (battle: Battle, state: CoilsState, { way, isStopping }: Turning, player: Point) => {
    const first = bandAt({ x: player.x, z: player.z - reach.north })
    const last = bandAt({ x: player.x, z: player.z + reach.south })
    const shownWay = isStopping ? -way : way
    for (let band = first; band <= last; band++) {
      const offset = state.travelled * sideOfBand(band) + (state.extraTravel[band] ?? 0)
      for (const { across, shift } of lanes) {
        const origin = (offset + shift) % spacing
        for (let x = Math.floor((player.x - reach.sideways) / spacing) * spacing + origin; x < player.x + reach.sideways; x += spacing) {
          const point = { x, z: band * bandWidth + across - bendAt(x) }
          if (!isBare(battle, point)) continue
          const direction = sideOfBand(bandCarrying(battle, point)) * shownWay
          const along = alongBandsAt(x)
          place(point, { x: along.x * direction, z: along.z * direction })
        }
      }
    }
  }

  const layWheel = (battle: Battle, state: CoilsState, { way, isStopping }: Turning) => {
    const { position } = mapOf(battle).arena
    const shownWay = isStopping ? -way : way
    for (const radius of wheelRings) {
      const side = radius < wheelBoundary ? 1 : -1
      const count = Math.floor((Math.PI * 2 * radius) / spacing)
      for (let index = 0; index < count; index++) {
        const angle = (index / count) * Math.PI * 2 + (state.travelled * side) / Math.max(radius, wheelHubReach)
        const direction = side * shownWay
        place({ x: position.x + Math.cos(angle) * radius, z: position.z + Math.sin(angle) * radius }, { x: -Math.sin(angle) * direction, z: Math.cos(angle) * direction })
      }
    }
  }

  return {
    group: new Group().add(rims.mesh, scales.mesh),
    update({ battle, player, beatPulse }: Frame) {
      const state = coilsOf(battle)
      scales.begin()
      rims.begin()
      if (state && battle.stage !== 'bossDefeated') {
        const turning = turningAt(state, battle.previousBar)
        size = turning.isStopping ? 1.3 + beatPulse * 0.25 : 1
        stretch = turning.isDrop && !turning.isStopping ? 1.5 : 1
        colour.set(scaleColours[currentRealm(battle).id] ?? usualScaleColour).multiplyScalar(turning.isStopping ? 1.35 + beatPulse * 0.4 : 0.9 + beatPulse * 0.15)
        if (battle.stage === 'fightingBoss') layWheel(battle, state, turning)
        else layBands(battle, state, turning, player.position)
      }
      scales.commit()
      rims.commit()
    },
  }
}
