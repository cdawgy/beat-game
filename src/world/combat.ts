import type { WeaponStats } from './arsenal'
import { isBoss, shove, traits } from './creatures'
import { closeShaveGain } from './closeShave'
import { distanceBetween, type Point } from './maths'
import type { Player } from './player'
import { furyGain } from './powers'
import { heroOf } from './heroes'
import { burnShare, chillOfHits, chillSeconds, criticalChance, criticalStrength } from './relics'
import { momentumGain } from './standFast'
import type { Battle, BattleEvents, Enemy } from './state'
import { twistOf } from './twists/twistList'

export type Attack = { battle: Battle; player: Player; stats: WeaponStats; step: number; bar: number; isEvolved: boolean; extras: number; events: BattleEvents }
export type CraftMoment = { battle: Battle; player: Player; stats: WeaponStats; from: number; to: number; seconds: number; events: BattleEvents }
export type Craft = { attack: (attack: Attack) => void; advance?: (moment: CraftMoment) => void }

const burnSeconds = 1.5
const bossResistance = 0.4
const deepestChill = 0.85
const damageShareAloft = 0.1

export const heal = (battle: Battle, amount: number) => {
  if (battle.outcome === 'undecided') battle.health = Math.min(battle.fullHealth, battle.health + amount)
}

export const chill = (enemy: Enemy, share: number, seconds: number) => {
  const slowed = Math.min(deepestChill, isBoss(enemy) ? share * bossResistance : share)
  const isAlreadyColder = enemy.slowedSecondsLeft > 0 && enemy.slowedShare > slowed
  if (isAlreadyColder) return
  enemy.slowedShare = slowed
  enemy.slowedSecondsLeft = seconds
}

export const hold = (enemy: Enemy, untilBar: number) => {
  if (!isBoss(enemy)) enemy.rootedUntilBar = Math.max(enemy.rootedUntilBar, untilBar)
}

export const burn = (enemy: Enemy, damagePerSecond: number, seconds: number, isVenom = false) => {
  enemy.isPoisoned = isVenom || (enemy.isPoisoned && enemy.burnSecondsLeft > 0)
  enemy.burnPerSecond = Math.max(enemy.burnSecondsLeft > 0 ? enemy.burnPerSecond : 0, damagePerSecond)
  enemy.burnSecondsLeft = Math.max(enemy.burnSecondsLeft, seconds)
}

export const damageShared = (battle: Battle, enemy: Enemy, damage: number) => damage * (enemy.isAloft ? damageShareAloft : 1) * (twistOf(battle)?.damageShare?.(battle, enemy) ?? 1)

export const strike = (battle: Battle, enemy: Enemy, from: Point, damage: number, shoveStrength: number, events: BattleEvents) => {
  const isCritical = Math.random() < criticalChance(battle.loadout) + (heroOf(battle).criticalChance ?? 0)
  const opening = enemy.health >= enemy.fullHealth ? heroOf(battle).openingNote ?? 1 : 1
  const dealt = damage * opening * battle.boosts.damage * furyGain(battle) * momentumGain(battle) * closeShaveGain(battle) * (isCritical ? criticalStrength(battle.loadout) : 1)
  const taken = damageShared(battle, enemy, dealt)
  events.hits.push({ position: { ...enemy.position }, damage: taken, isCritical })
  enemy.health -= taken
  enemy.secondsFlashing = 0.11
  shove(enemy, from, shoveStrength)
  const chilled = chillOfHits(battle.loadout)
  if (chilled) chill(enemy, chilled, chillSeconds)
  const share = burnShare(battle.loadout)
  if (share) burn(enemy, (dealt * share) / burnSeconds, burnSeconds)
}

export const nearestTo = (battle: Battle, point: Point, reach: number, isWanted: (enemy: Enemy) => boolean = () => true) =>
  battle.enemies
    .map((enemy) => ({ enemy, distance: distanceBetween(enemy.position, point) }))
    .filter(({ enemy, distance }) => distance < reach && enemy.health > 0 && isWanted(enemy))
    .sort((a, b) => a.distance - b.distance)
    .map(({ enemy }) => enemy)

export const bodyOf = (enemy: Enemy) => traits[enemy.kind].radius

export const enemiesInCircle = (battle: Battle, centre: Point, radius: number) =>
  battle.enemies.filter((enemy) => enemy.health > 0 && distanceBetween(enemy.position, centre) < radius + bodyOf(enemy))

export const enemiesInLine = (battle: Battle, from: Point, heading: Point, length: number, halfWidth: number) =>
  battle.enemies.filter((enemy) => {
    const offsetX = enemy.position.x - from.x
    const offsetZ = enemy.position.z - from.z
    const along = offsetX * heading.x + offsetZ * heading.z
    const across = Math.abs(offsetX * heading.z - offsetZ * heading.x)
    return enemy.health > 0 && along > -bodyOf(enemy) && along < length + bodyOf(enemy) && across < halfWidth + bodyOf(enemy)
  })

export const enemiesInArc = (battle: Battle, from: Point, facing: number, halfAngle: number, radius: number) =>
  enemiesInCircle(battle, from, radius).filter((enemy) => {
    const direction = Math.atan2(enemy.position.x - from.x, enemy.position.z - from.z)
    return Math.abs(Math.atan2(Math.sin(direction - facing), Math.cos(direction - facing))) < halfAngle || distanceBetween(enemy.position, from) < 1.5
  })
