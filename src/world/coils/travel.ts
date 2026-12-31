import { roomAt } from '../mapOf'
import type { Point } from '../maths'
import type { TwistMoment } from '../twists/twist'
import { paceAt, walk } from '../walking'
import { flowAt, groundSpeed, heldBand, heldPace } from './flow'
import { sideOfBand } from './bands'
import type { CoilsState } from './state'
import { dropPace, turningAt } from './turning'

const pickupRadius = 0.4
const breakableRadius = 1

export const rollCoils = (state: CoilsState, { battle, to, seconds }: TwistMoment) => {
  const { strength, way, isDrop } = turningAt(state, to)
  const pace = isDrop ? dropPace : 1
  const step = groundSpeed * strength * way * seconds
  state.travelled += step * pace
  const band = heldBand(battle, state)
  if (band !== null) state.extraTravel[band] = (state.extraTravel[band] ?? 0) + step * sideOfBand(band) * (Math.max(pace, heldPace) - pace)
}

const carry = ({ battle, map, seconds }: TwistMoment, position: Point, radius: number) => {
  if (roomAt(map, position) < radius) return
  const flow = flowAt(battle, position)
  if (!flow.x && !flow.z) return
  const share = paceAt(map, position) * seconds
  walk(map, position, flow.x * share, flow.z * share, radius)
}

export const carryWhatLies = (moment: TwistMoment) => {
  for (const pickup of moment.battle.pickups) if (!pickup.isChasing) carry(moment, pickup.position, pickupRadius)
  for (const { position } of moment.battle.breakables) carry(moment, position, breakableRadius)
}
