import { isBoss, isMiniBoss, traits } from '../creatures'
import { kindAt } from '../mapOf'
import { distanceBetween, type Point } from '../maths'
import { obstaclesNear } from '../obstacleLookup'
import { centreOfCell, type RealmMap } from '../realmMap'
import type { Battle, Enemy } from '../state'
import { solidMiddleRadius, wavesOfIslands, wavesPerIsland } from './climbMap'

const landingRoom = 2
const bodyRadius = 0.7

export const isGone = (ground: RealmMap, point: Point) => kindAt(ground, point) === 'deepWater'

export const isOnSlab = ({ climb }: RealmMap, point: Point) => Boolean(climb?.slab) && distanceBetween(climb!.slab!.centre, point) < climb!.slab!.radius

const isClearOfObstacles = (ground: RealmMap, point: Point) =>
  obstaclesNear(ground, point).every(({ position, radius }) => distanceBetween(position, point) > radius + bodyRadius)

export const solidGroundAhead = (ground: RealmMap, wavesFallen: number, from: Point): Point => {
  const { cellsAcross, rooms, climb } = ground
  const lastWaveOfIsland = Math.ceil(wavesFallen / wavesPerIsland) * wavesPerIsland
  const lasts = (wave: number) => !wave || wave > lastWaveOfIsland
  const isOnSummit = wavesFallen > wavesOfIslands && climb
  const isInReach = (point: Point) => !isOnSummit || distanceBetween(point, climb.summit.centre) < solidMiddleRadius - landingRoom
  let nearest = ground.start
  let shortest = Infinity
  for (let cell = 0; cell < rooms.length; cell++) {
    if (rooms[cell] < landingRoom || !lasts(climb?.fallsInWave[cell] ?? 0)) continue
    const point = { x: centreOfCell(ground, cell % cellsAcross), z: centreOfCell(ground, Math.floor(cell / cellsAcross)) }
    const distance = distanceBetween(point, from)
    if (distance >= shortest || !isInReach(point) || isOnSlab(ground, point) || !isClearOfObstacles(ground, point)) continue
    shortest = distance
    nearest = point
  }
  return nearest
}

const moveToSolidGround = (enemy: Enemy, ground: RealmMap, wavesFallen: number) =>
  Object.assign(enemy, { position: solidGroundAhead(ground, wavesFallen, enemy.position), push: { x: 0, z: 0 }, dash: null })

export const dropWhatStood = (battle: Battle, ground: RealmMap, wavesFallen: number) => {
  for (const enemy of battle.enemies) {
    if (traits[enemy.kind].flies || !isGone(ground, enemy.position)) continue
    if (isMiniBoss(enemy) || isBoss(enemy)) moveToSolidGround(enemy, ground, wavesFallen)
    else enemy.health = 0
  }
  battle.breakables = battle.breakables.filter(({ position }) => !isGone(ground, position))
  battle.strikes = battle.strikes.filter(({ centre }) => !isGone(ground, centre))
  battle.placed = battle.placed.filter(({ position }) => !isGone(ground, position))
  battle.holyGround = battle.holyGround.filter(({ centre }) => !isGone(ground, centre))
}

export const callInPickups = (battle: Battle, ground: RealmMap) => {
  for (const pickup of battle.pickups) if (isGone(ground, pickup.position)) pickup.isChasing = true
}
