import { distanceBetween } from '../maths'
import type { Beacon } from '../quest'
import type { Landmark } from '../realmMap'
import { finishStep, type QuestMoment } from './questStep'

const secondsToLight = 20
const secondsToFade = 70

export const placeBeacons = (landmarks: Landmark[]): Beacon[] =>
  landmarks.map(({ position, radius }) => ({ position: { ...position }, radius, charge: 0, isLit: false, isBurning: false }))

export const lightTheBeacons = (moment: QuestMoment) => {
  const { battle: { quest }, player, seconds } = moment
  quest.beacons.forEach((beacon, index) => {
    if (beacon.isLit) return
    beacon.isBurning = distanceBetween(player, beacon.position) < beacon.radius
    beacon.charge = beacon.isBurning ? Math.min(1, beacon.charge + seconds / secondsToLight) : Math.max(0, beacon.charge - seconds / secondsToFade)
    if (beacon.charge < 1) return
    beacon.isLit = true
    beacon.isBurning = false
    finishStep(moment, index)
  })
  if (!quest.isComplete) quest.progressInStep = Math.max(...quest.beacons.map(({ isLit, charge }) => (isLit ? 0 : charge)))
}
