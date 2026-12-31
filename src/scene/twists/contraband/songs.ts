import { CircleGeometry, DoubleSide, Group, MeshBasicMaterial } from 'three'
import type { Point } from '../../../world/maths'
import type { ContrabandState } from '../../../world/twists/contraband/state'
import { currentSettings } from '../../../profile/profile'
import { createInstances } from '../../effects/instances'
import type { Frame } from '../../frame'
import { createHornGeometry, songColour } from './horn'

const capacity = 100
const flightSeconds = 0.22
const arcBars = 0.25
const fadingBars = 1

type Flight = { from: Point; age: number }

export const createSongs = () => {
  const horns = createInstances(createHornGeometry(), new MeshBasicMaterial({ side: DoubleSide }), capacity)
  const shadows = createInstances(new CircleGeometry(0.95, 6).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: '#0d0b18', transparent: true, opacity: 0.6, depthWrite: false }), capacity)
  let flights: Flight[] = []

  return {
    group: new Group().add(shadows.mesh, horns.mesh),
    draw(from: Point) {
      if (flights.length < 24) flights.push({ from: { ...from }, age: 0 })
    },
    update({ barPosition, elapsed, seconds, palette, player }: Frame, { songs, thieves }: ContrabandState) {
      const colour = songColour(palette)
      const isCalm = currentSettings().reducedMotion
      const spin = isCalm ? 0 : elapsed * 1.8
      horns.begin()
      shadows.begin()
      for (const { position, from, bornBar, fadesBar } of songs) {
        const flown = Math.min(1, Math.max(0, (barPosition - bornBar) / arcBars))
        const x = from.x + (position.x - from.x) * flown
        const z = from.z + (position.z - from.z) * flown
        const size = Math.min(1, Math.max(0.35, (fadesBar - barPosition) / fadingBars))
        const bob = isCalm ? 0 : Math.sin(elapsed * 3 + position.x) * 0.15
        horns.add({ x, y: 0.55 + bob + Math.sin(flown * Math.PI) * 2.5, z, yaw: spin + position.z, scaleX: size, colour })
        shadows.add({ x, y: 0.12, z, scaleX: size, colour })
      }
      for (const { enemy } of thieves) horns.add({ x: enemy.position.x, y: 2.6, z: enemy.position.z, yaw: spin, scaleX: 0.9, colour })
      flights = flights.filter((flight) => (flight.age += seconds) < flightSeconds)
      for (const { from, age } of flights) {
        const share = age / flightSeconds
        horns.add({ x: from.x + (player.position.x - from.x) * share, y: 0.55 + share * 1.6, z: from.z + (player.position.z - from.z) * share, yaw: spin, scaleX: 1 - share * 0.5, colour })
      }
      horns.commit()
      shadows.commit()
    },
  }
}
