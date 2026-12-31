import { mapOf, roomAt } from '../../mapOf'
import { distanceBetween, type Point } from '../../maths'
import { currentRealm } from '../../progress'
import { spawnPointOutOfView } from '../../spawning'
import type { Battle, BattleEvents } from '../../state'
import { bearing, onward } from '../../strikeShapes'
import { isInView } from '../../view'
import { rulesOfRealm } from './realmRules'
import { dancerLooks, lineLimit, type RingDanceState, type Statue } from './state'

const wakeReach = 2.2
const quietWakeReach = 4
const statueRoom = 1.5
const groupsApart = 12
const travelRing = { nearest: 20, furthest: 50 }
const firstGroup = { nearest: 8, furthest: 15 }
const forgetBeyond = 80
const clearOfStones = 6
const arenaStatues = 10
const wholeTroupe = 4
const barsPerStatue = 3

const isClear = (battle: Battle, state: RingDanceState, point: Point) =>
  roomAt(mapOf(battle), point) >= statueRoom &&
  state.stones.every((stone) => distanceBetween(stone.position, point) > stone.radius + clearOfStones) &&
  state.statues.every((statue) => distanceBetween(statue.position, point) >= groupsApart)

const standStatue = (state: RingDanceState, position: Point, group: number, facing: number) =>
  state.statues.push({ position, facing, look: state.nextLook++ % dancerLooks, group, canWakeAt: 0, isWaking: false })

const standGroup = (battle: Battle, state: RingDanceState, anchor: Point, size: number) => {
  const group = state.nextGroup++
  const map = mapOf(battle)
  const facing = Math.random() * Math.PI * 2
  standStatue(state, anchor, group, facing)
  for (let attempt = 0, placed = 1; attempt < 24 && placed < size; attempt++) {
    const point = onward(anchor, facing + attempt * 2.4, 2 + (attempt % 3) * 0.7)
    if (roomAt(map, point) < statueRoom || state.statues.some((statue) => distanceBetween(statue.position, point) < 1.7)) continue
    standStatue(state, point, group, facing)
    placed += 1
  }
}

const travelAnchor = (battle: Battle, state: RingDanceState, hero: Point, { nearest, furthest }: typeof travelRing) =>
  spawnPointOutOfView(battle, hero, (point) => isClear(battle, state, point) && distanceBetween(point, hero) >= nearest, (from, attempt, attempts) => {
    const angle = Math.random() * Math.PI * 2
    const share = Math.random()
    let distance = nearest + (furthest - nearest) * share
    if (attempt < attempts / 2) while (distance < furthest && isInView(from, onward(from, angle, distance), 2)) distance += 3
    return onward(from, angle, distance)
  })

const arenaAnchor = (battle: Battle, state: RingDanceState, hero: Point) => {
  const { arena, arenaEntrance } = mapOf(battle)
  for (let attempt = 0; attempt < 30; attempt++) {
    const point = onward(arena.position, Math.random() * Math.PI * 2, 5 + Math.random() * (arena.radius - 8))
    const apart = attempt < 20 ? groupsApart : 4
    if (point.z > arenaEntrance.z - 2 || roomAt(mapOf(battle), point) < statueRoom || distanceBetween(point, hero) < 6) continue
    if (state.statues.every((statue) => distanceBetween(statue.position, point) >= apart)) return point
  }
  return null
}

const countAround = (state: RingDanceState, hero: Point) => state.statues.filter((statue) => distanceBetween(statue.position, hero) <= travelRing.furthest + 4).length

export const seedStatues = (battle: Battle, state: RingDanceState, hero: Point) => {
  const { statues, troupe } = rulesOfRealm(currentRealm(battle))
  state.isSeeded = true
  const towards = state.stones[0] ? bearing(hero, state.stones[0].position) : Math.PI
  const close = [0, 0.8, -0.8, 1.7, -1.7, Math.PI].map((turn) => onward(hero, towards + turn, firstGroup.nearest + 2)).find((point) => isClear(battle, state, point))
  const first = close ?? travelAnchor(battle, state, hero, firstGroup)
  if (first) standGroup(battle, state, first, troupe)
  for (let attempt = 0; attempt < 12 && state.statues.length < statues; attempt++) {
    const anchor = travelAnchor(battle, state, hero, { nearest: 14, furthest: travelRing.furthest })
    if (anchor) standGroup(battle, state, anchor, Math.min(troupe, statues - state.statues.length))
  }
}

export const fillArena = (battle: Battle, state: RingDanceState, hero: Point) => {
  const { arena } = mapOf(battle)
  const { troupe } = rulesOfRealm(currentRealm(battle))
  state.statues = state.statues.filter(({ position }) => distanceBetween(position, arena.position) < arena.radius)
  for (let attempt = 0; attempt < 20 && state.statues.length < arenaStatues; attempt++) {
    const anchor = arenaAnchor(battle, state, hero)
    if (anchor) standGroup(battle, state, anchor, Math.min(troupe, arenaStatues - state.statues.length))
  }
}

export const topUpStatues = (battle: Battle, state: RingDanceState, hero: Point, bar: number) => {
  const { statues, troupe } = rulesOfRealm(currentRealm(battle))
  const size = troupe >= wholeTroupe ? troupe : 1
  if ((bar - 1) % (barsPerStatue * size) !== 0) return
  if (state.isFighting) {
    if (state.statues.length >= arenaStatues) return
    const anchor = arenaAnchor(battle, state, hero)
    if (anchor) standGroup(battle, state, anchor, Math.min(size, arenaStatues - state.statues.length))
    return
  }
  state.statues = state.statues.filter((statue) => distanceBetween(statue.position, hero) < forgetBeyond)
  if (countAround(state, hero) >= statues) return
  const anchor = travelAnchor(battle, state, hero, travelRing)
  if (anchor) standGroup(battle, state, anchor, size)
}

export const touchStatues = (state: RingDanceState, hero: Point, isQuiet: boolean) => {
  const reach = isQuiet ? quietWakeReach : wakeReach
  let hasTouched = false
  let room = lineLimit - state.line.length - state.statues.filter(({ isWaking }) => isWaking).length
  for (const statue of state.statues) {
    if (statue.isWaking || statue.canWakeAt > state.now || distanceBetween(statue.position, hero) > reach) continue
    const troupe = state.statues.filter((other) => other === statue || (other.group === statue.group && !other.isWaking && other.canWakeAt <= state.now))
    for (const each of troupe) {
      if (room <= 0) break
      each.isWaking = true
      hasTouched = true
      room -= 1
    }
  }
  return hasTouched
}

export const wakeTouched = (state: RingDanceState, events: BattleEvents) => {
  const woken = state.statues.filter(({ isWaking }) => isWaking)
  if (!woken.length) return
  state.statues = state.statues.filter(({ isWaking }) => !isWaking)
  if (!state.line.length) state.barsWithoutRing = 0
  for (const { position, facing, look } of woken) {
    if (state.line[0]) state.line[0].footprints.length = 0
    state.line.unshift({ position: { ...position }, facing, look, wokeAt: state.now, footprints: [] })
    events.twist.push({ kind: 'woke', position: { ...position } })
  }
}

export const nearestStatue = (statues: Statue[], point: Point) =>
  statues.reduce<Statue | null>((best, statue) => (!best || distanceBetween(statue.position, point) < distanceBetween(best.position, point) ? statue : best), null)
