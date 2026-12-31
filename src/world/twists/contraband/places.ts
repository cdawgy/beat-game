import { mapOf, roomAt } from '../../mapOf'
import { distanceBetween, type Point } from '../../maths'
import { obstaclesNear } from '../../obstacleLookup'
import type { RealmMap } from '../../realmMap'
import type { Battle } from '../../state'
import { bearing, onward } from '../../strikeShapes'
import type { RealmRules } from './realmRules'
import type { Lamp, LampHours } from './state'

const near = { least: 50, most: 90, fallback: 40 }
const farLamp = 90
const echoLamp = { least: 40, most: 75 }
const farPay = 1.5
const cartReach = 45
const cartStride = 3
const cartRoom = 2
const cartTurns = [0, 0.4, -0.4, 0.8, -0.8, 1.2, -1.2, 1.6, -1.6]
const cartStarts = 8

type Place = { index: number; position: Point; radius: number }

const oneOf = <Item>(items: Item[]) => items[Math.floor(Math.random() * items.length)]

const within = (places: Place[], from: Point, least: number, most: number) => places.filter(({ position }) => {
  const away = distanceBetween(position, from)
  return away >= least && away <= most
})

const byDistance = (places: Place[], from: Point) => [...places].sort((a, b) => distanceBetween(a.position, from) - distanceBetween(b.position, from))

const usualPlace = (places: Place[], from: Point) => {
  const good = within(places, from, near.least, near.most)
  if (good.length) return oneOf(good)
  const sorted = byDistance(places, from)
  return sorted.find(({ position }) => distanceBetween(position, from) >= near.fallback) ?? sorted[sorted.length - 1]
}

const farPlace = (places: Place[], from: Point) => {
  const good = within(places, from, farLamp, Infinity)
  return good.length ? oneOf(good) : byDistance(places, from)[places.length - 1]
}

const echoPlace = (places: Place[], first: Point) => {
  const good = within(places, first, echoLamp.least, echoLamp.most)
  return good.length ? oneOf(good) : byDistance(places, first).find(({ position }) => distanceBetween(position, first) >= echoLamp.least) ?? places[0]
}

const canRoll = (map: RealmMap, point: Point) =>
  roomAt(map, point) >= cartRoom && Math.hypot(point.x, point.z) < map.radius - 6 && point.z > map.corridorEntrance.z + 6 &&
  obstaclesNear(map, point).every((obstacle) => distanceBetween(obstacle.position, point) > obstacle.radius + 1.2)

const rollFrom = (map: RealmMap, start: Point, first: number) => {
  const path = [{ ...start }]
  let heading = first
  for (let rolled = 0; rolled < cartReach; rolled += cartStride) {
    const from = path[path.length - 1]
    const turn = cartTurns.find((angle) => {
      const next = onward(from, heading + angle, cartStride)
      return canRoll(map, next) && canRoll(map, onward(from, heading + angle, cartStride / 2)) && distanceBetween(next, start) > rolled * 0.6
    })
    if (turn === undefined) break
    heading += turn
    path.push(onward(from, heading, cartStride))
  }
  return path
}

export const planCart = (map: RealmMap, start: Point, towards: Point) => {
  const facing = bearing(start, towards)
  let best = [{ ...start }]
  for (let turn = 0; turn < cartStarts && best.length <= cartReach / cartStride; turn++) {
    const path = rollFrom(map, start, facing + (turn / cartStarts) * Math.PI * 2)
    if (path.length > best.length) best = path
  }
  return best
}

export const pointAlong = (path: Point[], travelled: number): Point => {
  const step = Math.min(path.length - 1, travelled / cartStride)
  const index = Math.min(path.length - 2, Math.floor(step))
  if (index < 0) return path[0]
  const share = step - index
  return { x: path[index].x + (path[index + 1].x - path[index].x) * share, z: path[index].z + (path[index + 1].z - path[index].z) * share }
}

const lampAt = ({ index, position, radius }: Place, hours: LampHours, pays = 1): Lamp => ({ ...hours, position: { ...position }, radius, pays, isFull: false, landmark: index, path: [], travelled: 0, wasEntered: false })

export const chooseLamps = (battle: Battle, player: Point, rules: RealmRules, last: number[], showBar: number, burnBar: number): Lamp[] => {
  const map = mapOf(battle)
  const places = map.landmarks.map(({ position, radius }, index) => ({ index, position, radius }))
  const fresh = places.filter(({ index }) => !last.includes(index))
  const hours = { callBar: showBar, burnBar, outBar: burnBar + rules.burnBars }
  const first = usualPlace(fresh, player)
  const others = places.filter((place) => place !== first)
  if (rules.isPaired) {
    const second = farPlace(others, player)
    const lamps = [lampAt(first, hours), lampAt(second, hours)]
    const isSecondFarther = distanceBetween(second.position, player) >= distanceBetween(first.position, player)
    lamps[isSecondFarther ? 1 : 0].pays = farPay
    return lamps
  }
  if (rules.isEchoed) {
    const second = echoPlace(others, first.position)
    return [lampAt(first, hours), lampAt(second, { callBar: showBar, burnBar: hours.outBar, outBar: hours.outBar + rules.burnBars })]
  }
  const lamp = lampAt(first, hours)
  if (rules.isRolling) lamp.path = planCart(map, first.position, player)
  return [lamp]
}
