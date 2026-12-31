import { mapOf } from '../../mapOf'
import { distanceBetween, type Point } from '../../maths'
import { finishStep } from '../../quests/questStep'
import type { Player } from '../../player'
import type { TwistMoment } from '../twist'
import { isInLee } from './lee'
import { across, along, lane } from './plan'
import type { NorthernGaleState } from './state'
import { angleBetween, windowAngle } from './wind'

export const needs = [20, 30, 40]
export const boostRide = 12
export const boostBars = 1
const longRide = 80
const upwindToCrack = 55
const galesCellStaysOpen = 2
const halfPace = 6
const quarterPace = 3
const steeringThatMoves = 0.2
const breakBeats = 1
const jump = 3
const messageBars = 3

export const needOf = (stepsDone: number) => needs[Math.min(needs.length - 1, stepsDone)]

export const endRide = (state: NorthernGaleState) => Object.assign(state, { ride: 0, isRiding: false, brokenBeats: 0 })

const goingWith = ({ velocity }: Player, heading: Point) => velocity.x * heading.x + velocity.z * heading.z

export const trackRide = ({ battle, player, from, to }: TwistMoment, state: NorthernGaleState) => {
  const { position } = player
  const { heading } = state
  const last = state.last ?? (state.last = { ...position })
  const stepX = position.x - last.x
  const stepZ = position.z - last.z
  const forward = Math.hypot(stepX, stepZ) > jump ? 0 : stepX * heading.x + stepZ * heading.z
  last.x = position.x
  last.z = position.z
  state.inLee = isInLee(mapOf(battle), position, heading)
  if (state.strength <= 0) return void endRide(state)
  const upwindBefore = state.upwind
  state.upwind -= forward
  if (upwindBefore < upwindToCrack && state.upwind >= upwindToCrack) state.openGales = galesCellStaysOpen
  const own = goingWith(player, heading)
  const isSteering = player.steering > steeringThatMoves
  if (!state.isRiding) {
    if (!isSteering || own <= halfPace || state.inLee) return
    Object.assign(state, { ride: 0, isRiding: true, rideWasClean: true, brokenBeats: 0 })
  }
  const isGoing = isSteering && own > quarterPace
  const isBroken = !isSteering || own < -0.5 || (state.inLee && !isGoing)
  state.brokenBeats = isBroken ? state.brokenBeats + (to - from) * 4 : 0
  if (state.brokenBeats > breakBeats) return void endRide(state)
  if (isGoing) state.ride += Math.max(0, forward)
  if (state.ride >= longRide && state.rideWasClean && !battle.feats.includes('longRide')) battle.feats.push('longRide')
}

const say = (state: NorthernGaleState, text: string) => (state.message = { text, until: state.clock.time + messageBars })

export const tryGate = (moment: TwistMoment, state: NorthernGaleState, before: Point) => {
  const { battle, player, events, to } = moment
  const gate = state.gates[state.gate]
  if (!gate || battle.stage !== 'travelling' || battle.quest.isComplete) return
  const was = along(gate.position, gate.axis, before)
  const is = along(gate.position, gate.axis, player.position)
  if (was >= 0 || is < 0 || Math.abs(across(gate.position, gate.axis, player.position)) >= lane.halfWidth || distanceBetween(before, player.position) > jump) return
  const need = needOf(battle.quest.stepsDone)
  const isOpenToWind = state.strength > 0 && angleBetween(state.heading, gate.axis) < windowAngle
  if (!isOpenToWind || state.ride < need) {
    events.twist.push({ kind: 'gateShut', position: { ...gate.position } })
    return void say(state, isOpenToWind ? 'Too short a ride: start further upwind' : 'Wait for the next gale')
  }
  gate.isOpen = true
  state.gate += 1
  state.message = null
  events.twist.push({ kind: 'gateOpened', position: { ...gate.position } })
  const beat = Math.ceil(to * 4) / 4
  events.cues.push({ voice: 'windRing', bar: beat, step: Math.round(beat * 16) % 16 })
  finishStep(moment, gate.landmark)
}
