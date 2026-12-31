import { DoubleSide, MeshBasicMaterial, OctahedronGeometry, type Color } from 'three'
import type { Point } from '../../../world/maths'
import { createInstances } from '../../effects/instances'

const mostBursts = 24
const leavesPerBurst = 7
const flightSeconds = 0.45

type Burst = { at: Point; reach: number; age: number }
type Flight = { from: Point; to: Point; age: number }

const mostFlights = 60
const travelSeconds = 0.4
const landingReach = 2.2

export const createLeaves = () => {
  const leaves = createInstances(new OctahedronGeometry(0.42).scale(0.45, 0.2, 1), new MeshBasicMaterial({ side: DoubleSide }), mostBursts * leavesPerBurst + mostFlights)
  let bursts: Burst[] = []
  let flights: Flight[] = []

  const burst = (at: Point, reach: number) => {
    if (bursts.length >= mostBursts) bursts.shift()
    bursts.push({ at: { ...at }, reach, age: 0 })
  }

  return {
    mesh: leaves.mesh,
    burst,
    fly(from: Point, to: Point) {
      if (flights.length >= mostFlights) flights.shift()
      flights.push({ from: { ...from }, to, age: 0 })
    },
    update(seconds: number, colour: Color, isCalm: boolean) {
      bursts = bursts.filter((burst) => (burst.age += seconds) < flightSeconds)
      leaves.begin()
      flights = flights.filter((flight) => {
        flight.age += seconds
        if (flight.age < travelSeconds) return true
        burst(flight.to, landingReach)
        return false
      })
      for (const { from, to, age } of flights) {
        const share = isCalm ? 1 : age / travelSeconds
        const x = from.x + (to.x - from.x) * share
        const z = from.z + (to.z - from.z) * share
        leaves.add({ x, y: 0.7 + (isCalm ? 0 : Math.sin(share * Math.PI) * 2.2), z, yaw: Math.atan2(to.x - from.x, to.z - from.z), roll: share * 5, scaleX: 1.3, colour })
      }
      for (const { at, reach, age } of bursts) {
        const share = age / flightSeconds
        const far = reach * (isCalm ? 0.8 : share * (2 - share))
        for (let leaf = 0; leaf < leavesPerBurst; leaf++) {
          const angle = (leaf / leavesPerBurst) * Math.PI * 2 + reach
          leaves.add({ x: at.x + Math.sin(angle) * far, y: 0.5 + (isCalm ? 0 : Math.sin(share * Math.PI) * 1.1), z: at.z + Math.cos(angle) * far, yaw: angle, scaleX: 1 - share * 0.6, colour })
        }
      }
      leaves.commit()
    },
  }
}
