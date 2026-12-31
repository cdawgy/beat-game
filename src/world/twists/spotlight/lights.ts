import { clamp, distanceBetween, smoothstep, type Point } from '../../maths'
import type { Battle } from '../../state'
import { onward } from '../../strikeShapes'
import { arenaLamp, falseLamp, isDropAt, radiusAt, reachAt, movesOf, rulesOfBoss, rulesOfRealm, type Lamp } from './rules'
import type { Lane, Light, Place, SpotlightState } from './state'

const barsPerCount = 2

const within = (value: number, { ahead, behind }: Lane) => clamp(value, -behind, ahead)

export const positionIn = (place: Place, lamp: Lamp, time: number, reach: number): Point => {
  const swing = reach * Math.sin((Math.PI * 2 * time) / lamp.period + lamp.turn)
  const along = within(lamp.axis === 'along' && !lamp.isFalse ? lamp.offset + swing : lamp.isFalse ? swing / 2 : lamp.offset, place.along)
  const across = within(lamp.isFalse ? lamp.offset : lamp.axis === 'across' ? swing : 0, place.sides?.[lamp.offset] ?? place.across)
  return onward(onward(place.mark, place.heading, along), place.heading + Math.PI / 2, across)
}

export const moveShare = ({ movedAt, moveBars, clock }: SpotlightState) => smoothstep(0, 1, (clock.time - movedAt) / moveBars)

export const countingLampAt = (time: number) => Math.floor(Math.max(0, time) / barsPerCount) % 2

export const isDimmed = ({ clock, darkUntil }: SpotlightState) => darkUntil > 0 && clock.time < darkUntil

export const isDark = ({ clock, darkFrom, darkUntil }: SpotlightState) => clock.time >= darkFrom && clock.time < darkUntil

const hungAt = (battle: Battle, time: number) => {
  const realm = rulesOfRealm(battle)
  const boss = battle.stage === 'fightingBoss' ? rulesOfBoss(battle) : null
  return {
    lamps: boss ? (boss.hasFalseLight ? [arenaLamp, falseLamp] : [arenaLamp]) : realm.lamps(isDropAt(time)),
    reach: boss ? boss.reach : (realm.reach ?? reachAt(time)),
    radius: boss ? boss.radius : (realm.radius ?? radiusAt(time)),
    isAlternating: !boss && Boolean(realm.isAlternating),
  }
}

export const landingsOf = (battle: Battle, { next, clock }: SpotlightState) => {
  if (!next) return []
  const { every, at, glide } = movesOf(battle)
  const arrival = Math.ceil((clock.time - at - glide) / every) * every + at + glide
  const { lamps, reach, radius } = hungAt(battle, arrival)
  return lamps.filter(({ isFalse }) => !isFalse).map((lamp) => ({ position: positionIn(next, lamp, arrival, reach), radius }))
}

export const lightsOf = (battle: Battle, state: SpotlightState): Light[] => {
  const { time } = state.clock
  const { lamps, reach, radius, isAlternating } = hungAt(battle, time)
  const share = moveShare(state)
  const counting = isAlternating ? countingLampAt(time) : -1
  const isOut = isDark(state)
  return lamps.map((lamp, index) => {
    const to = positionIn(state.place, lamp, time, state.place.still ? 0 : reach)
    const from = share < 1 ? positionIn(state.from, lamp, time, state.from.still ? 0 : reach) : to
    const position = { x: from.x + (to.x - from.x) * share, z: from.z + (to.z - from.z) * share }
    const isFalse = Boolean(lamp.isFalse)
    return { position, radius, isFalse, counts: !isFalse && !isOut && (counting < 0 || counting === index) }
  })
}

export const isResting = ({ stage, quest }: Battle) => stage === 'bossDefeated' || (stage === 'travelling' && quest.isComplete)

export const isOver = (battle: Battle, { clock, encoreUntil }: SpotlightState) => isResting(battle) && clock.time >= encoreUntil

export const litBy = (lights: Light[], point: Point, margin = 0) =>
  lights.flatMap((light, index) => (light.counts && distanceBetween(light.position, point) <= light.radius + margin ? [index] : []))

export const nearestLight = (lights: Light[], point: Point) =>
  lights.filter(({ counts }) => counts).sort((a, b) => distanceBetween(a.position, point) - distanceBetween(b.position, point))[0]
