import { BoxGeometry, Color, Group, MeshBasicMaterial, MeshLambertMaterial, OctahedronGeometry } from 'three'
import { currentSettings } from '../../../profile/profile'
import type { Point } from '../../../world/maths'
import { rulesOfRealm } from '../../../world/twists/ringDance/realmRules'
import { barsBetweenRings } from '../../../world/twists/ringDance/ring'
import type { RingDanceState } from '../../../world/twists/ringDance/state'
import { currentRealm } from '../../../world/progress'
import { createInstances } from '../../effects/instances'
import type { Frame } from '../../frame'
import { dancerFigures, statueFigures } from './figures'

const statueCapacity = 60
const dancerCapacity = 24
const figureSize = 1.15
const ribbonHeight = 1.3
const spinBars = 0.5
const reach = 1.25
const white = new Color('#ffffff')
const ink = new Color('#14101f')

export const createDancers = () => {
  const material = new MeshLambertMaterial({ vertexColors: true, flatShading: true })
  const alive = dancerFigures().map((geometry) => createInstances(geometry, material, dancerCapacity))
  const stoned = statueFigures().map((geometry) => createInstances(geometry, material, statueCapacity))
  const ribbon = createInstances(new BoxGeometry(1, 1, 1), new MeshBasicMaterial(), 48)
  const marks = createInstances(new OctahedronGeometry(1), new MeshBasicMaterial(), 160)
  const every = [...alive, ...stoned, ribbon, marks]
  const thread = new Color()
  const spot = { x: 0, y: 0, z: 0, yaw: 0, scaleX: 1, scaleY: 1, scaleZ: 1, colour: white }
  const put = (into: typeof marks, x: number, y: number, z: number, yaw: number, scaleX: number, scaleY = scaleX, scaleZ = scaleX, colour = white) => {
    spot.x = x
    spot.y = y
    spot.z = z
    spot.yaw = yaw
    spot.scaleX = scaleX
    spot.scaleY = scaleY
    spot.scaleZ = scaleZ
    spot.colour = colour
    into.add(spot)
  }
  const glint = new Color()

  const tie = (from: Point, to: Point, thickness: number) => {
    const x = to.x - from.x
    const z = to.z - from.z
    const length = Math.hypot(x, z)
    if (length < 0.05) return
    const middleX = (from.x + to.x) / 2
    const middleZ = (from.z + to.z) / 2
    const yaw = Math.atan2(x, z)
    put(ribbon, middleX, ribbonHeight, middleZ, yaw, thickness, thickness, length, thread)
    put(ribbon, middleX, ribbonHeight - thickness, middleZ, yaw, thickness * 1.7, thickness * 0.5, length, ink)
  }

  const drawStatues = ({ elapsed }: Frame, { statues, clock }: RingDanceState, isCalm: boolean) => {
    const isQuiet = clock.phase?.kind === 'quiet'
    for (const { position, facing, look } of statues) {
      put(stoned[look], position.x, 0, position.z, facing, figureSize)
      const bob = isCalm ? 0 : Math.sin(elapsed * 3 + position.x) * 0.12
      const size = isQuiet ? 0.3 : 0.2
      put(marks, position.x, 2.85 + bob, position.z, elapsed, size, size * 1.7, size, glint)
    }
  }

  const drawRevellers = ({ elapsed, beatPulse }: Frame, { revellers, stones, freed }: RingDanceState, isCalm: boolean) => {
    for (const { stone, angle, look } of revellers) {
      const { position, radius } = stones[stone]
      const at = angle + (isCalm ? 0 : elapsed * 0.6)
      const x = position.x + Math.sin(at) * (radius + 1.3)
      const z = position.z + Math.cos(at) * (radius + 1.3)
      put(alive[look], x, isCalm ? 0 : beatPulse * 0.25, z, at + Math.PI / 2, figureSize)
    }
    for (const { position, facing, look } of freed) {
      put(alive[look], position.x, isCalm ? 0 : beatPulse * 0.45, position.z, facing + (isCalm ? 0 : elapsed * 2.5), figureSize)
    }
  }

  const drawLine = ({ battle, player, beatPulse, elapsed }: Frame, state: RingDanceState, isCalm: boolean) => {
    const { line, lit, clock, now, struck, silenceAt, barsWithoutRing, lastRingAt } = state
    const kind = clock.phase?.kind
    const { wildBars } = rulesOfRealm(currentRealm(battle))
    const isFading = silenceAt !== null || (wildBars !== undefined && barsWithoutRing >= wildBars - 2)
    const spin = !isCalm && struck && now - struck.at < spinBars ? (now - struck.at) / spinBars : 0
    const isResting = now - lastRingAt < barsBetweenRings
    const thickness = isResting ? 0.06 : kind === 'drop' ? 0.2 : 0.12
    let from: Point = player.position
    for (let index = 0; index < line.length; index++) {
      const { position, facing, look } = line[index]
      const isLit = index === lit
      const isGrey = isFading && (isCalm ? index % 2 === 0 : Math.floor(elapsed * 4 + index) % 2 === 0)
      const isSpinning = spin > 0 && index < struck!.size
      const hop = isCalm ? 0 : beatPulse * 0.3
      const yaw = facing + (isSpinning ? spin * Math.PI * 4 : 0)
      const figures = isGrey ? stoned : alive
      put(figures[look], position.x, isSpinning ? 0.4 : hop, position.z, yaw, figureSize * (isLit ? 1.3 : 1))
      tie(from, position, thickness)
      from = position
      if (isLit) put(marks, position.x, 3.5, position.z, elapsed * 3, 0.55, 0.9, 0.55)
      if (kind === 'quiet' || clock.time < 0) continue
      const points = kind === 'drop' ? 4 : 2
      for (let point = 0; point < points; point++) {
        const angle = facing + Math.PI / 2 + (point * Math.PI * 2) / points
        put(marks, position.x + Math.sin(angle) * reach, 0.45, position.z + Math.cos(angle) * reach, angle, 0.1, 0.1, 0.38, thread)
      }
    }
  }

  return {
    group: new Group().add(...every.map(({ mesh }) => mesh)),
    update(frame: Frame, state: RingDanceState) {
      const isCalm = currentSettings().reducedMotion
      thread.copy(frame.palette[1]).lerp(white, 0.25)
      glint.copy(frame.palette[1]).lerp(white, 0.5)
      for (const each of every) each.begin()
      drawStatues(frame, state, isCalm)
      drawRevellers(frame, state, isCalm)
      drawLine(frame, state, isCalm)
      for (const each of every) each.commit()
    },
  }
}
