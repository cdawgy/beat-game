import { BoxGeometry, Vector3 } from 'three'
import { weapons } from '../../world/arsenal'
import type { BattleEvents, Bolt } from '../../world/state'
import type { Frame } from '../frame'
import type { EffectPart } from './effectPart'
import type { FlashLight } from './flashLight'
import { createInstances } from './instances'
import { glowing, glowMaterial } from './materials'

const capacity = 360
const boltSeconds = 0.15
const segmentLength = 1.3
const jitter = 0.7
const height = 1.3
const coreColour = glowing('#e8f0ff', 3)
const haloColour = glowing(weapons.stormTome.colour, 1.8)

type Segment = { x: number; y: number; z: number; yaw: number; pitch: number; length: number; secondsLeft: number }

export const createBolts = (flashLight: FlashLight): EffectPart => {
  const geometry = new BoxGeometry(1, 1, 1)
  const cores = createInstances(geometry, glowMaterial(), capacity)
  const halos = createInstances(geometry, glowMaterial(0.45), capacity)
  const segments: Segment[] = Array.from({ length: capacity }, () => ({ x: 0, y: 0, z: 0, yaw: 0, pitch: 0, length: 0, secondsLeft: 0 }))
  const start = new Vector3()
  const end = new Vector3()
  const span = new Vector3()
  let next = 0

  const addSegment = () => {
    span.subVectors(end, start)
    const segment = segments[next]
    next = (next + 1) % capacity
    segment.x = (start.x + end.x) / 2
    segment.y = (start.y + end.y) / 2
    segment.z = (start.z + end.z) / 2
    segment.length = span.length()
    segment.yaw = Math.atan2(span.x, span.z)
    segment.pitch = -Math.asin(span.y / (segment.length || 1))
    segment.secondsLeft = boltSeconds
  }

  const wander = () => (Math.random() * 2 - 1) * jitter

  const forge = ({ from, to }: Bolt) => {
    const pieces = Math.min(8, Math.max(2, Math.round(Math.hypot(to.x - from.x, to.z - from.z) / segmentLength)))
    start.set(from.x, height, from.z)
    for (let piece = 1; piece <= pieces; piece++) {
      const share = piece / pieces
      end.set(from.x + (to.x - from.x) * share, height, from.z + (to.z - from.z) * share)
      if (piece < pieces) end.add(span.set(wander(), wander() * 0.6, wander()))
      addSegment()
      start.copy(end)
    }
    flashLight.flash(to.x, to.z, haloColour)
  }

  return {
    objects: [cores.mesh, halos.mesh],
    react(events: BattleEvents) {
      events.bolts.forEach(forge)
    },
    update({ seconds }: Frame) {
      cores.begin()
      halos.begin()
      for (const segment of segments) {
        if (segment.secondsLeft <= 0) continue
        segment.secondsLeft -= seconds
        const { x, y, z, yaw, pitch, length } = segment
        const thickness = 0.4 + 0.6 * Math.max(0, segment.secondsLeft / boltSeconds)
        cores.add({ x, y, z, yaw, pitch, scaleX: 0.12 * thickness, scaleY: 0.12 * thickness, scaleZ: length, colour: coreColour })
        halos.add({ x, y, z, yaw, pitch, scaleX: 0.45 * thickness, scaleY: 0.45 * thickness, scaleZ: length, colour: haloColour })
      }
      cores.commit()
      halos.commit()
    },
    clear() {
      segments.forEach((segment) => (segment.secondsLeft = 0))
    },
  }
}
