import { distanceBetween, type Point } from '../maths'
import { currentRealm } from '../progress'
import { finishStep } from '../quests/questStep'
import type { RealmMap } from '../realmMap'
import type { Battle } from '../state'
import type { TwistMoment } from '../twists/twist'
import { hitsToBreakShell, type FallingStarsState, type Throne } from './state'

const reachOfStar = 5
const reachOfHint = 9
const throneRadius = 2.2

export const raiseThrones = (battle: Battle, map: RealmMap): Throne[] =>
  currentRealm(battle).quest.kind === 'twist' ? map.landmarks.map(({ position }) => ({ position, hitsLeft: hitsToBreakShell })) : []

export const strikeShells = (state: FallingStarsState, centre: Point, moment: TwistMoment) => {
  const { battle, events } = moment
  state.thrones.forEach((throne, index) => {
    if (battle.quest.isComplete || battle.quest.landmarksDone[index] || distanceBetween(centre, throne.position) > reachOfStar) return
    throne.hitsLeft -= 1
    events.twist.push({ kind: throne.hitsLeft ? 'shellStruck' : 'throneFell', position: { ...throne.position } })
    if (!throne.hitsLeft) finishStep(moment, index)
  })
}

export const watchThrones = (state: FallingStarsState, { battle, player }: TwistMoment) => {
  const near = state.thrones.find((throne, index) => !battle.quest.landmarksDone[index] && distanceBetween(throne.position, player.position) < reachOfHint)
  state.nearbyShellHits = near?.hitsLeft ?? null
}

const withThrones = new WeakMap<RealmMap, RealmMap>()

export const standThrones = (state: FallingStarsState, map: RealmMap): RealmMap => {
  if (!state.thrones.length) return map
  const known = withThrones.get(map)
  if (known) return known
  const thrones = state.thrones.map(({ position }) => ({ position, radius: throneRadius, isLarge: true, turn: 0 }))
  const standing = { ...map, obstacles: [...map.obstacles, ...thrones] }
  withThrones.set(map, standing)
  return standing
}
