import type { Captive } from '../captive'
import { distanceBetween } from '../maths'
import { twistOf } from '../twists/twistList'
import type { Rescue, RescueMoment } from './rescue'

export const besideReach = 3.2

const barsToWait = 2
const barsInTheDark = 3
const barsToDance = 4
const danceReach = 6.5
const steeringThatDances = 0.2

export const isBeside = ({ captive, player }: RescueMoment, reach = besideReach) => distanceBetween(player.position, captive.cell.centre) < reach

const passBars = (captive: Captive, bars: number, barsNeeded: number) => {
  captive.barsBeside = Math.max(0, captive.barsBeside + bars)
  captive.share = Math.min(1, captive.barsBeside / barsNeeded)
  return captive.share === 1
}

const waitBeside = (moment: RescueMoment) => {
  const { captive, from, to } = moment
  if (!captive.isWallBroken) return false
  captive.isBeside = isBeside(moment)
  return passBars(captive, captive.isBeside ? to - from : from - to, barsToWait) && captive.isBeside
}

const waitForTheMoment = (barsNeeded: number, solidReach?: number): Rescue => ({
  place: 'openGround',
  solidReach,
  advance: (moment) => {
    const { battle, captive, player, from, to } = moment
    const isThere = isBeside(moment)
    captive.isBeside = isThere && (twistOf(battle)?.isTimeToFree?.(battle, player.position) ?? true)
    return passBars(captive, captive.isBeside ? to - from : isThere ? 0 : from - to, barsNeeded) && captive.isBeside
  },
})

export const crackedWall: Rescue = { place: 'behindWall', advance: waitBeside }
export const fallingSlab: Rescue = { place: 'underSlab', advance: waitBeside }
export const divingBell = waitForTheMoment(barsToWait, 1.5)
export const darkness = waitForTheMoment(barsInTheDark)

export const dance: Rescue = {
  place: 'openGround',
  ringReach: danceReach,
  advance: (moment) => {
    const { captive, player, from, to } = moment
    captive.isBeside = isBeside(moment, danceReach) && player.steering > steeringThatDances
    return passBars(captive, captive.isBeside ? to - from : from - to, barsToDance) && captive.isBeside
  },
}
