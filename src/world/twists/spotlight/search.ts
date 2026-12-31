import { distanceBetween } from '../../maths'
import type { HiddenCell } from '../../hiddenCell'
import { bearing, onward } from '../../strikeShapes'
import type { TwistMoment } from '../twist'
import { moveShare } from './lights'
import { nextPlace } from './marks'
import { placeAt, type SpotlightState } from './state'

const patienceBars = 8
const restBars = 16
const travelBars = 2
const wallReach = 30
const beforeWall = 2
const apart = 3.5

const onWall = ({ wall, facing }: HiddenCell) => {
  const out = bearing({ x: 0, z: 0 }, facing)
  const side = { ahead: apart, behind: apart }
  return { ...placeAt(onward(wall, out, beforeWall), out + Math.PI / 2, side), still: true as const }
}

const goTo = (state: SpotlightState, place: SpotlightState['place']) =>
  Object.assign(state, { from: state.place, place, next: null, movedAt: state.clock.time, moveBars: travelBars })

export const isSearching = ({ searchUntil }: SpotlightState) => searchUntil > 0

export const isOnWall = ({ clock, searchUntil }: SpotlightState) => searchUntil > 0 && clock.time >= searchUntil - restBars

export const keepWaiting = ({ battle, player, events, to }: TwistMoment, state: SpotlightState) => {
  const { captive } = battle
  const { time } = state.clock
  if (isSearching(state)) {
    if (time < state.searchUntil || !captive) return
    goTo(state, nextPlace(battle, state.place.mark, player.position))
    state.searchUntil = 0
    state.outsideSinceBar = time
    return
  }
  if (!captive || captive.isWallBroken || state.isHeroInside || distanceBetween(player.position, captive.cell.wall) > wallReach) {
    state.outsideSinceBar = time
    return
  }
  if (time - state.outsideSinceBar < patienceBars || moveShare(state) < 1) return
  goTo(state, onWall(captive.cell))
  state.searchUntil = time + travelBars + restBars
  events.twist.push({ kind: 'booed' })
  events.cues.push({ voice: 'boo', bar: to + 0.0625, step: 1 })
}
