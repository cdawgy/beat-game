import type { Point } from '../../maths'
import { currentRealm } from '../../progress'
import { tickClock } from '../phraseClock'
import type { TwistMoment } from '../twist'
import { bossCycle, rulesOfRealm } from './realmRules'
import type { NorthernGaleState } from './state'

export const windowAngle = 0.8
const barsOfTurnNotice = 2
const fading = [0.75, 0.5, 0.25, 0]
const bossWinds: Point[] = [{ x: 0, z: 1 }, { x: -1, z: 0 }, { x: 0, z: -1 }, { x: 1, z: 0 }]

export const angleBetween = (a: Point, b: Point) => Math.abs(Math.atan2(a.x * b.z - a.z * b.x, a.x * b.x + a.z * b.z))

const turnedRight = (into: Point, { x, z }: Point, angle: number) => {
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  into.x = x * cos - z * sin
  into.z = z * cos + x * sin
}

const strengthAt = (state: NorthernGaleState) => {
  const phase = state.clock.phase?.name
  if (phase === 'gale') return 1
  if (phase !== 'fade') return 0
  return fading[Math.min(fading.length - 1, Math.floor(state.clock.progress * fading.length + 1e-6))]
}

export const pulseOf = ({ clock }: NorthernGaleState) => 1.2 - 0.3 * (clock.time - Math.floor(clock.time))
export const blowing = (state: NorthernGaleState) => (state.strength > 0 ? state.strength * pulseOf(state) : 0)

const steer = ({ battle, events, to }: TwistMoment, state: NorthernGaleState) => {
  const { clock } = state
  if (state.isFighting) {
    const cycle = Math.floor(Math.max(0, clock.time) / bossCycle.bars)
    Object.assign(state.base, bossWinds[cycle % bossWinds.length])
  } else if (clock.phase?.name === 'calm') Object.assign(state.base, state.gates[Math.min(state.gate, state.gates.length - 1)]?.axis ?? state.base)

  const { turns } = rulesOfRealm(currentRealm(battle))
  const inCycle = !state.isFighting && clock.phase?.name !== 'calm'
  let done = 0
  let angle = 0
  let called = 0
  for (const { bar, by } of inCycle ? turns : []) {
    if (clock.bar >= bar) {
      done += 1
      angle += by
    } else if (clock.bar >= bar - barsOfTurnNotice && !called) called = by
  }
  turnedRight(state.heading, state.base, angle)
  turnedRight(state.nextHeading, state.base, angle + called)
  if (called && !state.isTurning) {
    events.twist.push({ kind: 'turnCalled' })
    events.cues.push({ voice: 'windTurns', bar: Math.ceil(to * 4) / 4, step: Math.round(Math.ceil(to * 4) * 4) % 16 })
  }
  if (done > state.turnsDone) events.twist.push({ kind: 'turned' })
  state.isTurning = Boolean(called)
  state.turnsDone = done
}

export const blow = (moment: TwistMoment, state: NorthernGaleState) => {
  const { battle } = moment
  const cycle = state.isFighting ? bossCycle : rulesOfRealm(currentRealm(battle)).cycle
  const before = state.strength
  const { bars } = tickClock(state.clock, cycle, moment)
  state.strength = strengthAt(state)
  if (before === 0 && state.strength > 0) state.upwind = 0
  if (before > 0 && state.strength === 0) state.openGales = Math.max(0, state.openGales - 1)
  steer(moment, state)
  return bars
}
