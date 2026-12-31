import { roomAt } from '../mapOf'
import { distanceBetween, type Point } from '../maths'
import { obstaclesNear } from '../obstacleLookup'
import { finishStep } from '../quests/questStep'
import type { RealmMap } from '../realmMap'
import type { TwistMoment } from '../twists/twist'
import type { EchoState, StonePair } from './state'

export const stoneReach = 2.4
export const barsToWake = 2
const barsToLead = 3
const barsToFollow = 10
const stonesApart = 14
const roomForStone = 1.5
const roomForPath = 0.7
const pathSteps = 10
const searchRings = 7
const ringSpacing = 4
const turnsTried = 8

const clearanceAt = (map: RealmMap, point: Point) =>
  obstaclesNear(map, point).reduce((least, { position, radius }) => Math.min(least, distanceBetween(position, point) - radius), roomAt(map, point))

const pathRoom = (map: RealmMap, [a, b]: [Point, Point]) => {
  let least = Infinity
  for (let step = 1; step < pathSteps; step++) {
    const share = step / pathSteps
    least = Math.min(least, roomAt(map, { x: a.x + (b.x - a.x) * share, z: a.z + (b.z - a.z) * share }))
  }
  return least
}

const pairAround = ({ x, z }: Point, angle: number): [Point, Point] => {
  const alongX = (Math.sin(angle) * stonesApart) / 2
  const alongZ = (Math.cos(angle) * stonesApart) / 2
  return [{ x: x - alongX, z: z - alongZ }, { x: x + alongX, z: z + alongZ }]
}

const placePair = (map: RealmMap, landmark: Point): [Point, Point] => {
  let best = pairAround(landmark, 0)
  let bestShare = -Infinity
  for (let ring = 0; ring < searchRings; ring++) {
    for (let side = 0; side < (ring ? turnsTried : 1); side++) {
      const outward = (side / turnsTried) * Math.PI * 2
      const centre = { x: landmark.x + Math.sin(outward) * ring * ringSpacing, z: landmark.z + Math.cos(outward) * ring * ringSpacing }
      for (let turn = 0; turn < turnsTried; turn++) {
        const stones = pairAround(centre, (turn / turnsTried) * Math.PI)
        const share = Math.min(clearanceAt(map, stones[0]) / roomForStone, clearanceAt(map, stones[1]) / roomForStone, pathRoom(map, stones) / roomForPath)
        if (share >= 1) return stones
        if (share <= bestShare) continue
        best = stones
        bestShare = share
      }
    }
  }
  return best
}

export const placeStones = (map: RealmMap): StonePair[] =>
  map.realm.quest.kind === 'twist' ? map.landmarks.map(({ position }) => ({ stones: placePair(map, position), barsFilled: 0, isFilling: false, barsStood: 0, leadSide: null, leadUntil: 0 })) : []

const followTheLead = (pair: StonePair, player: Point, from: number, to: number) => {
  const side = pair.stones.findIndex((stone) => distanceBetween(player, stone) <= stoneReach)
  if (pair.leadSide !== null && side !== pair.leadSide && !pair.isFilling && to > pair.leadUntil) pair.leadSide = null
  if (side < 0 || (pair.leadSide !== null && side !== pair.leadSide)) {
    pair.barsStood = 0
    return
  }
  pair.barsStood += to - from
  if (pair.barsStood < barsToLead) return
  pair.leadSide = side
  pair.leadUntil = to + barsToFollow
}

export const wakeStones = (state: EchoState, moment: TwistMoment) => {
  const { battle, player, from, to, events } = moment
  const isAsked = battle.stage === 'travelling' && battle.quest.kind === 'twist'
  state.isOnStone = false
  state.isEchoOnStone = false
  state.pairs.forEach((pair, index) => {
    pair.isFilling = false
    if (!isAsked || battle.quest.isComplete || battle.quest.landmarksDone[index]) return
    pair.stones.forEach((stone, side) => {
      const other = pair.stones[1 - side]
      const isStoodOn = distanceBetween(player.position, stone) <= stoneReach
      const isEchoed = state.echoes.some((echo) => echo.isPresent && distanceBetween(echo, other) <= stoneReach)
      state.isOnStone ||= isStoodOn
      state.isEchoOnStone ||= isEchoed
      pair.isFilling ||= isStoodOn && isEchoed
    })
    followTheLead(pair, player.position, from, to)
    if (!pair.isFilling) return
    pair.barsFilled += to - from
    battle.quest.progressInStep = Math.min(1, pair.barsFilled / barsToWake)
    if (pair.barsFilled < barsToWake) return
    pair.isFilling = false
    events.twist.push({ kind: 'stonesWoke', position: { ...pair.stones[0] } }, { kind: 'stonesWoke', position: { ...pair.stones[1] } })
    finishStep(moment, index)
  })
}
