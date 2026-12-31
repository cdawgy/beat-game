import { mapOf } from '../../mapOf'
import { distanceBetween, type Point } from '../../maths'
import type { RealmMap } from '../../realmMap'
import type { BattleEvents } from '../../state'
import { walk } from '../../walking'
import type { TwistMoment } from '../twist'
import type { Dancer, RingDanceState } from './state'

export const spacing = 2.2
const longestGap = 12
const catchUpPace = 12 * 1.6
const dancerBody = 0.45
const footprintsApart = 0.5
const footprintsKept = 26
export const restAfterTurning = 0.5

export const turnToStone = (state: RingDanceState, turned: Set<Dancer>, events: BattleEvents) => {
  if (!turned.size) return
  for (const { position, facing, look } of turned) {
    state.statues.push({ position, facing, look, group: state.nextGroup++, canWakeAt: state.now + restAfterTurning, isWaking: false })
  }
  const [first] = turned
  events.twist.push({ kind: 'stoned', position: { ...first.position }, value: turned.size })
  state.line = state.line.filter((dancer) => !turned.has(dancer))
}

export const cutFrom = (state: RingDanceState, index: number, events: BattleEvents) => turnToStone(state, new Set(state.line.slice(index)), events)

const leaveFootprint = ({ footprints }: Dancer, { x, z }: Point) => {
  const last = footprints[footprints.length - 1]
  if (last && Math.hypot(x - last.x, z - last.z) < footprintsApart) return
  footprints.push({ x, z })
  if (footprints.length > footprintsKept) footprints.shift()
}

const stepAlong = (map: RealmMap, dancer: Dancer, lead: Point, stride: number) => {
  const { position, footprints } = dancer
  let left = stride
  for (let turns = 0; left > 0.001 && turns < 6; turns++) {
    const goal = footprints[0] ?? lead
    const away = distanceBetween(position, goal)
    const share = away <= left ? 1 : left / away
    const stepX = (goal.x - position.x) * share
    const stepZ = (goal.z - position.z) * share
    if (away > 0.05) dancer.facing = Math.atan2(stepX, stepZ)
    walk(map, position, stepX, stepZ, dancerBody)
    left -= away * share
    if (share < 1 || !footprints.length) break
    footprints.shift()
  }
}

export const followTheHero = ({ battle, player, seconds, events }: TwistMoment, state: RingDanceState) => {
  const map = mapOf(battle)
  let lead: Point = player.position
  for (let index = 0; index < state.line.length; index++) {
    const dancer = state.line[index]
    const gap = distanceBetween(dancer.position, lead)
    if (gap > longestGap) return cutFrom(state, index, events)
    leaveFootprint(dancer, lead)
    if (gap > spacing) stepAlong(map, dancer, lead, Math.min(gap - spacing, catchUpPace * seconds))
    lead = dancer.position
  }
}
