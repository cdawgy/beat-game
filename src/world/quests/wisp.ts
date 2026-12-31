import { hopsTravelled } from '../creatures'
import { costToGoal, createFlowField, headingToGoal, type FlowField } from '../flowField'
import { distanceBetween, type Point } from '../maths'
import type { Wisp } from '../quest'
import type { RealmMap } from '../realmMap'
import { finishStep, type QuestMoment } from './questStep'

const companionDistance = 10
const drainingDistance = 3.6
const drainPerEnemy = 5
const mostDrain = 24
const healingPerSecond = 7
const fullHealth = 100
const hopLength = 1.9
const arrivalDistance = 2.5
const firstDrift = 32
const wholeMap = 290

type Journey = { place: number; field: FlowField; fullCost: number; wokeAt: Point }
const journeys = new WeakMap<Wisp, Journey>()

const drift = (position: Point, heading: Point, step: number) => {
  position.x += heading.x * step
  position.z += heading.z * step
}

const planJourney = (map: RealmMap, wisp: Wisp): Journey => {
  const field = createFlowField(map, wisp.restingPlaces[wisp.nextPlace], wholeMap)
  const journey = { place: wisp.nextPlace, field, fullCost: costToGoal(field, wisp.position), wokeAt: { ...wisp.position } }
  journeys.set(wisp, journey)
  return journey
}

const journeyOf = (map: RealmMap, wisp: Wisp) => {
  const known = journeys.get(wisp)
  return known?.place === wisp.nextPlace ? known : planJourney(map, wisp)
}

export const wakeWisp = (map: RealmMap): Wisp => {
  const restingPlaces = map.landmarks.map(({ position }) => ({ ...position }))
  const position = { ...map.start }
  const field = createFlowField(map, restingPlaces[0], wholeMap)
  for (let drifted = 0; drifted < firstDrift; drifted++) {
    const heading = headingToGoal(field, position)
    drift(position, heading, 1)
  }
  return { position, health: fullHealth, fullHealth, isWaiting: true, restingPlaces, nextPlace: 0 }
}

const feelEnemies = ({ battle, seconds }: QuestMoment, wisp: Wisp) => {
  const crowd = battle.enemies.filter(({ position }) => distanceBetween(position, wisp.position) < drainingDistance).length
  const change = crowd ? -Math.min(mostDrain, crowd * drainPerEnemy) : healingPerSecond
  wisp.health = Math.min(wisp.fullHealth, wisp.health + change * seconds)
}

export const guideTheWisp = (moment: QuestMoment) => {
  const { battle: { quest }, map, player, from, to } = moment
  const { wisp } = quest
  if (!wisp) return
  const { field, fullCost, wokeAt } = journeyOf(map, wisp)
  wisp.isWaiting = distanceBetween(player, wisp.position) > companionDistance
  if (!wisp.isWaiting) {
    const heading = headingToGoal(field, wisp.position)
    const step = hopLength * (hopsTravelled(to * 4) - hopsTravelled(from * 4))
    drift(wisp.position, heading, step)
  }
  feelEnemies(moment, wisp)
  if (wisp.health <= 0) Object.assign(wisp, { position: { ...wokeAt }, health: wisp.fullHealth })
  quest.progressInStep = Math.min(1, Math.max(0, 1 - costToGoal(field, wisp.position) / fullCost))
  if (distanceBetween(wisp.position, wisp.restingPlaces[wisp.nextPlace]) > arrivalDistance) return
  const arrived = wisp.nextPlace
  wisp.nextPlace = Math.min(wisp.restingPlaces.length - 1, arrived + 1)
  wisp.health = wisp.fullHealth
  finishStep(moment, arrived)
}
