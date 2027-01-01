import { damageShared } from './combat'
import { createEnemy, enemiesOf, enemyTypes, hopsTravelled, isCaller, isMiniBoss, traits } from './creatures'
import { headingToGoal, seesGoal, costToGoal } from './flowField'
import { mapOf } from './mapOf'
import { distanceBetween, easeToward, headingBetween, type Point } from './maths'
import { currentRealm, currentZone, threatMinutes } from './progress'
import { pursuitField } from './pursuit'
import { hasSpawning, spawnPressure } from './quests/questPressure'
import { hordeGain } from './relics'
import { rideAlong } from './riding'
import { holdEnemy } from './seals'
import { findSpawnPoint } from './spawning'
import type { Battle, CallerRole, Enemy, EnemyKind, EnemyRole } from './state'
import { twistOf } from './twists/twistList'
import { keepOnLand, paceAt, walk } from './walking'

export { isBoss, shove, traits } from './creatures'

const strayDistance = 54
const lostDistance = 34
const lostCost = 85
const bodyRadius = 0.5
const wardenSight = 30
const wardenRoaming = 11
const wardenPace = 0.45
const largestHorde = 250
const personalSpace = 1.3
const crowdDuringBoss = 24

export const callersNow = (battle: Battle, player: Point): CallerRole[] => {
  if (battle.stage !== 'travelling') return []
  const miniBosses = battle.enemies.filter((enemy) => isMiniBoss(enemy) && distanceBetween(enemy.position, player) < wardenSight).map(({ kind }) => kind)
  return [...new Set<EnemyKind>([...miniBosses, ...currentRealm(battle).rolesByZone[currentZone(battle)]])].filter(isCaller)
}

const chooseRole = (battle: Battle): EnemyRole => {
  const realm = currentRealm(battle)
  const allowed = battle.stage === 'travelling' ? realm.rolesByZone[currentZone(battle)] : enemiesOf(realm).filter((role) => !isCaller(role))
  const twist = twistOf(battle)
  const free = allowed.filter((role) => battle.enemies.filter((enemy) => enemy.kind === role).length < (twist?.mostAtOnce?.(battle, role) ?? traits[role].mostAtOnce))
  let roll = Math.random() * free.reduce((sum, role) => sum + enemyTypes[role].chance, 0)
  return free.find((role) => (roll -= enemyTypes[role].chance) <= 0) ?? allowed[0] ?? 'swarmling'
}

export const raisePack = (battle: Battle, role: EnemyRole, centre: Point) => {
  const count = enemyTypes[role].packSize
  for (let member = 0; member < count; member++) {
    const position = { x: centre.x + (Math.random() - 0.5) * 4, z: centre.z + (Math.random() - 0.5) * 4 }
    keepOnLand(mapOf(battle), position, bodyRadius)
    holdEnemy(battle, position, 1)
    battle.enemies.push(createEnemy(role, position, threatMinutes(battle)))
  }
  return count
}

const spawnPack = (battle: Battle, player: Point, role: EnemyRole) => {
  const centre = findSpawnPoint(battle, player)
  return centre ? raisePack(battle, role, centre) : 0
}

export const spawnNewcomers = (battle: Battle, player: Point, beatsPassed: number) => {
  if (!hasSpawning(battle, player)) return
  const isBossFight = battle.stage === 'fightingBoss'
  const perBeat = Math.min(15, 0.9 + threatMinutes(battle) * 1.15) * (isBossFight ? 0.3 : spawnPressure(battle)) * hordeGain(battle.loadout)
  battle.spawnsOwed = Math.min(24, battle.spawnsOwed + perBeat * beatsPassed)
  const limit = isBossFight ? crowdDuringBoss + battle.realmIndex * 6 : largestHorde
  while (battle.spawnsOwed >= 7) {
    if (battle.enemies.length >= limit) return
    battle.spawnsOwed -= spawnPack(battle, player, chooseRole(battle)) + 1
  }
}

const isLost = (battle: Battle, enemy: Enemy, player: Point) => {
  const distance = distanceBetween(enemy.position, player)
  return distance > strayDistance || (distance > lostDistance && costToGoal(pursuitField(battle, player), enemy.position) > lostCost)
}

const bringBackStrays = (battle: Battle, enemy: Enemy, player: Point) => {
  if (battle.stage !== 'travelling' || enemy.home || !hasSpawning(battle, player) || !isLost(battle, enemy, player)) return
  const position = findSpawnPoint(battle, player)
  if (!position) return
  enemy.position = position
  enemy.rootedUntilBar = 0
  enemy.dash = null
}

const smoulder = (battle: Battle, enemy: Enemy, seconds: number) => {
  if (enemy.burnSecondsLeft <= 0) return
  enemy.burnSecondsLeft -= seconds
  enemy.health -= damageShared(battle, enemy, enemy.burnPerSecond * seconds)
}

const driftStep = (enemy: Enemy, seconds: number): Point => {
  const step = { x: enemy.push.x * seconds, z: enemy.push.z * seconds }
  enemy.push.x = easeToward(enemy.push.x, 0, 7, seconds)
  enemy.push.z = easeToward(enemy.push.z, 0, 7, seconds)
  return step
}

const dashStep = (enemy: Enemy, dash: NonNullable<Enemy['dash']>, seconds: number): Point => {
  const length = Math.min(dash.distanceLeft, dash.speed * seconds)
  dash.distanceLeft -= length
  if (dash.distanceLeft <= 0) enemy.dash = null
  return { x: dash.heading.x * length, z: dash.heading.z * length }
}

const nowhere: Point = { x: 0, z: 0 }

const roamStep = (enemy: Enemy, home: Point, stride: number): Point => {
  const angle = enemy.age * 0.35
  const heading = headingBetween(enemy.position, { x: home.x + Math.sin(angle) * wardenRoaming, z: home.z + Math.cos(angle) * wardenRoaming })
  enemy.facing = Math.atan2(heading.x, heading.z)
  return { x: heading.x * stride * wardenPace, z: heading.z * stride * wardenPace }
}

const oppositeStep = (enemy: Enemy, partner: Enemy, player: Point, stride: number): Point => {
  const goal = { x: player.x * 2 - partner.position.x, z: player.z * 2 - partner.position.z }
  const length = Math.min(distanceBetween(enemy.position, goal), stride * 2.2)
  const heading = headingBetween(enemy.position, goal)
  const towardPlayer = headingBetween(enemy.position, player)
  enemy.facing = Math.atan2(towardPlayer.x, towardPlayer.z)
  return { x: heading.x * length, z: heading.z * length }
}

const hopStep = (battle: Battle, enemy: Enemy, player: Point, stride: number): Point => {
  const partner = traits[enemy.kind].opposes ? battle.enemies.find(({ kind }) => kind === enemy.kind) : undefined
  if (partner && partner !== enemy) return oppositeStep(enemy, partner, player, stride)
  const own = traits[enemy.kind].step?.(enemy, player, stride, { arena: mapOf(battle).arena, others: battle.enemies })
  const distance = distanceBetween(enemy.position, player)
  if (own) {
    const towardPlayer = headingBetween(enemy.position, player)
    enemy.facing = Math.atan2(towardPlayer.x, towardPlayer.z)
    return own
  }
  if (enemy.home && distance > wardenSight) return roamStep(enemy, enemy.home, stride)
  const { hop, comfortableDistance, flies } = traits[enemy.kind]
  const field = pursuitField(battle, player)
  const isDirect = flies || battle.stage !== 'travelling' || seesGoal(field, enemy.position)
  const heading = isDirect ? headingBetween(enemy.position, player) : headingToGoal(field, enemy.position, player)
  const direction = !isDirect || distance > comfortableDistance + 1 ? 1 : distance < comfortableDistance - 2 ? -0.7 : 0
  const length = stride * hop * direction * (flies ? 1 : paceAt(mapOf(battle), enemy.position))
  enemy.facing = Math.atan2(heading.x, heading.z)
  return { x: heading.x * length, z: heading.z * length }
}

const takeStep = (battle: Battle, enemy: Enemy, drift: Point, step: Point) => {
  if (traits[enemy.kind].flies) {
    enemy.position.x += drift.x + step.x
    enemy.position.z += drift.z + step.z
  } else if (walk(mapOf(battle), enemy.position, drift.x + step.x, drift.z + step.z, bodyRadius)) enemy.dash = null
  holdEnemy(battle, enemy.position, 0.8)
}

export const moveEnemies = (battle: Battle, player: Point, from: number, to: number, seconds: number) => {
  const stride = Math.min(3.3, 2.3 + battle.realmIndex * 0.22) * (hopsTravelled(to * 4) - hopsTravelled(from * 4))
  const twist = twistOf(battle)
  for (const enemy of battle.enemies) {
    enemy.age += seconds
    enemy.secondsFlashing = Math.max(0, enemy.secondsFlashing - seconds)
    smoulder(battle, enemy, seconds)
    enemy.slowedSecondsLeft = Math.max(0, enemy.slowedSecondsLeft - seconds)
    const pace = (enemy.slowedSecondsLeft > 0 ? 1 - enemy.slowedShare : 1) * (twist?.enemyPaceAt?.(battle, enemy) ?? 1)
    bringBackStrays(battle, enemy, player)
    const drift = driftStep(enemy, seconds)
    const push = twist?.enemyPush?.(battle, enemy)
    if (push) Object.assign(drift, { x: drift.x + push.x * seconds, z: drift.z + push.z * seconds })
    if (rideAlong(battle, enemy, to)) continue
    const step = enemy.dash ? dashStep(enemy, enemy.dash, seconds) : enemy.rootedUntilBar <= to ? hopStep(battle, enemy, player, stride * pace) : nowhere
    takeStep(battle, enemy, drift, step)
  }
}

export const keepEnemiesApart = (enemies: Enemy[]) => {
  for (let first = 0; first < enemies.length; first++) {
    const a = enemies[first].position
    for (let second = first + 1; second < enemies.length; second++) {
      const b = enemies[second].position
      const gapX = a.x - b.x
      if (Math.abs(gapX) >= personalSpace) continue
      const gapZ = a.z - b.z
      const gap = Math.hypot(gapX, gapZ) || 0.001
      if (gap >= personalSpace) continue
      const nudge = ((personalSpace - gap) / gap) * 0.25
      a.x += gapX * nudge
      a.z += gapZ * nudge
      b.x -= gapX * nudge
      b.z -= gapZ * nudge
    }
  }
}
