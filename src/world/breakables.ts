import { isAboutToFall } from './climb/fallenGround'
import { kindAt, mapOf, roomAt } from './mapOf'
import { distanceBetween, type Point } from './maths'
import { obstaclesNear } from './obstacleLookup'
import { dropPickup } from './pickups'
import { drawPower } from './powers'
import type { Battle, BattleEvents } from './state'
import { isInView } from './view'

export type Breakable = { position: Point; turn: number; size: number }

const mostAtOnce = 8
const nearest = 9
const furthest = 38
const forgottenDistance = 50
const spacing = 10
const roomNeeded = 1.8
const spaceBeforeCorridor = 5
const viewMargin = 2
const attemptsWhenSettling = 160
const attemptsPerUpdate = 4
const smashingReach = 4.4
const secondsBetweenPowers = 16
const powerChance = 0.5
const coinChance = 0.2
const secondCoinChance = 0.3

const isClear = (battle: Battle, point: Point) => {
  const map = mapOf(battle)
  return (
    point.z > map.corridorEntrance.z + spaceBeforeCorridor &&
    roomAt(map, point) > roomNeeded &&
    kindAt(map, point) !== 'shallowWater' &&
    !isAboutToFall(map, battle.climb, point) &&
    !obstaclesNear(map, point).some(({ position, radius }) => distanceBetween(position, point) < radius + 1.4) &&
    !map.landmarks.some((landmark) => distanceBetween(landmark.position, point) < landmark.radius) &&
    !map.shrines.some((shrine) => distanceBetween(shrine, point) < 4) &&
    !(battle.captive && distanceBetween(battle.captive.cell.centre, point) < battle.captive.cell.radius) &&
    !battle.breakables.some(({ position }) => distanceBetween(position, point) < spacing)
  )
}

const tryToPlace = (battle: Battle, player: Point, mayBeSeen: boolean) => {
  const angle = Math.random() * Math.PI * 2
  const distance = nearest + Math.sqrt(Math.random()) * (furthest - nearest)
  const position = { x: player.x + Math.sin(angle) * distance, z: player.z + Math.cos(angle) * distance }
  if ((!mayBeSeen && isInView(player, position, viewMargin)) || !isClear(battle, position)) return
  battle.breakables.push({ position, turn: Math.random() * Math.PI * 2, size: 0.9 + Math.random() * 0.25 })
}

export const scatterBreakables = (battle: Battle) => {
  battle.breakables = []
  const { start } = mapOf(battle)
  for (let attempt = 0; attempt < attemptsWhenSettling && battle.breakables.length < mostAtOnce; attempt++) tryToPlace(battle, start, true)
}

export const replaceBreakables = (battle: Battle, player: Point) => {
  if (battle.stage !== 'travelling') return
  battle.breakables = battle.breakables.filter(({ position }) => distanceBetween(position, player) < forgottenDistance)
  for (let attempt = 0; attempt < attemptsPerUpdate && battle.breakables.length < mostAtOnce; attempt++) tryToPlace(battle, player, false)
}

const isPowerDue = ({ smashed, secondsSurvived, nextPowerAt }: Battle) => smashed === 1 || (secondsSurvived >= nextPowerAt && Math.random() < powerChance)

const spill = (battle: Battle, position: Point) => {
  battle.smashed += 1
  if (isPowerDue(battle)) {
    battle.nextPowerAt = battle.secondsSurvived + secondsBetweenPowers
    dropPickup(battle, 'power', position, 1, drawPower(battle))
  } else if (Math.random() < coinChance) dropPickup(battle, 'coin', position, Math.random() < secondCoinChance ? 2 : 1)
}

export const smashAround = (battle: Battle, player: Point, events: BattleEvents) => {
  const smashed = battle.breakables.filter(({ position }) => distanceBetween(position, player) < smashingReach)
  if (!smashed.length) return
  battle.breakables = battle.breakables.filter((breakable) => !smashed.includes(breakable))
  smashed.forEach(({ position }) => {
    events.smashed.push(position)
    spill(battle, position)
  })
}
