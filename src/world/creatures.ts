import { bosses } from '../bosses/bossList'
import { enemies, enemyRoles } from '../enemies/enemyList'
import type { EnemyType } from '../enemies/enemyType'
import { headingBetween, type Point } from './maths'
import type { Landmark } from './realmMap'
import type { Realm } from './realms/realm'
import type { Battle, BossKind, CallerRole, Enemy, EnemyKind, EnemyRole } from './state'

export type Traits = { health: number; touchDamage: number; strikeDamage: number; radius: number; hop: number; shoveability: number; worth: number; comfortableDistance: number; mostAtOnce: number; flies?: boolean; isLarge?: boolean; opposes?: boolean; step?: (enemy: Enemy, player: Point, stride: number, surroundings: { arena: Landmark; others: Enemy[] }) => Point | null }

export const enemyTypes: Record<EnemyRole, EnemyType> = enemies
export const traits: Record<EnemyKind, Traits> = { ...enemies, ...bosses }

export const isBossKind = (kind: EnemyKind): kind is BossKind => kind in bosses
export const isBoss = (enemy: Enemy): enemy is Enemy & { kind: BossKind } => isBossKind(enemy.kind)
export const isCaller = (kind: EnemyKind): kind is CallerRole => !isBossKind(kind) && Boolean(enemyTypes[kind].call)
export const isLarge = ({ kind }: { kind: EnemyKind }) => Boolean(traits[kind].isLarge)
export const isMiniBoss = ({ isElite, isWarden }: Enemy) => isElite || isWarden
export const livingBosses = (battle: Battle) => battle.enemies.filter(isBoss)

export const enemiesOf = ({ rolesByZone }: Realm) => enemyRoles.filter((role) => rolesByZone.some((roles) => roles.includes(role)))
export const nameOfEnemy = ({ enemyNames }: Realm, role: EnemyRole) => enemyNames[role] ?? enemyTypes[role].title

const toughness = (minutes: number) => 1 + minutes * 0.17 + minutes * minutes * 0.024
export const damageGrowth = (battle: Battle) => 1 + battle.realmIndex * 0.16

export const createEnemy = (kind: EnemyKind, position: Point, minutes: number): Enemy => {
  const health = traits[kind].health * (isBossKind(kind) ? 1 : toughness(minutes))
  return { kind, isElite: false, isWarden: false, home: null, position: { ...position }, push: { x: 0, z: 0 }, facing: 0, health, fullHealth: health, age: 0, secondsFlashing: 0, rootedUntilBar: 0, dash: null, burnPerSecond: 0, burnSecondsLeft: 0, isPoisoned: false, axeReadyAtBar: 0, slowedShare: 0, slowedSecondsLeft: 0 }
}

export const createBoss = (kind: BossKind, arena: Point) =>
  Array.from({ length: traits[kind].mostAtOnce }, (_, twin) => createEnemy(kind, { x: arena.x + (twin * 2 - (traits[kind].mostAtOnce - 1)) * 6, z: arena.z - 5 }, 0))

export const hopsTravelled = (beat: number) => Math.floor(beat) + 1 - (1 - (beat - Math.floor(beat))) ** 3

const miniBossShoveability = 0.2

export const shove = (enemy: Enemy, from: Point, strength: number) => {
  if (enemy.dash) return
  const heading = headingBetween(from, enemy.position)
  const force = strength * traits[enemy.kind].shoveability * (isMiniBoss(enemy) ? miniBossShoveability : 1)
  enemy.push.x = heading.x * force
  enemy.push.z = heading.z * force
}
