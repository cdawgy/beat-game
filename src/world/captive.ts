import type { WeaponId } from './arsenalTypes'
import type { HeroId } from './heroes'
import { hiddenCellOf, type HiddenCell } from './hiddenCell'
import { sealedMapOf } from './mapOf'
import { distanceBetween, type Point } from './maths'
import type { Player } from './player'
import { currentLevel, currentRealm } from './progress'
import type { RescueTask } from './rescues/rescue'
import { rescueOf, type RescueId } from './rescues/rescueList'
import type { Battle, BattleEvents, Enemy } from './state'

export type Captive = {
  hero: HeroId
  rescue: RescueId
  needs: WeaponId | null
  cell: HiddenCell
  task: RescueTask
  isWallBroken: boolean
  isMet: boolean
  isNear: boolean
  isBeside: boolean
  barsBeside: number
  share: number
  shareOnLastBeat: number
  isFree: boolean
  barsFree: number
}

export const barsUntilNamed = 1.25
export const barsUntilGone = 2.25
const nearReach = 14

const breakingReach = 4.6
const beatsPerBar = 4
const stirsUntilFree = 8

export const hideCaptive = (battle: Battle) => {
  const { hiddenHero } = currentLevel(battle)
  battle.captive = null
  if (hiddenHero?.realm !== currentRealm(battle).id || battle.heroesFreed.includes(hiddenHero.hero)) return
  const { hero, rescue, needs = null } = hiddenHero
  const { place, begin } = rescueOf(hiddenHero)
  const cell = hiddenCellOf(sealedMapOf(battle), place)
  battle.captive = {
    hero, rescue, needs, cell, task: begin?.(battle, cell) ?? { kind: 'wait' }, isWallBroken: place === 'openGround',
    isMet: false, isNear: false, isBeside: false, barsBeside: 0, share: 0, shareOnLastBeat: 0, isFree: false, barsFree: 0,
  }
}

const breakCellWall = ({ captive }: Battle, player: Point, events: BattleEvents) => {
  if (!captive || captive.isWallBroken || captive.cell.place !== 'behindWall' || distanceBetween(player, captive.cell.wall) > breakingReach) return
  captive.isWallBroken = true
  events.wallBroken = { ...captive.cell.wall }
}

export const strikePrison = (battle: Battle, weapon: WeaponId, player: Point, events: BattleEvents) => {
  const { captive } = battle
  if (!captive || captive.isFree) return
  breakCellWall(battle, player, events)
  rescueOf(captive).whenAttacked?.({ battle, captive, player, weapon, events })
}

export const tellCaptiveOfDeath = ({ captive }: Battle, enemy: Enemy) => {
  if (captive && !captive.isFree) rescueOf(captive).whenSlain?.(captive, enemy)
}

export const isKeeper = ({ captive }: Battle, enemy: Enemy) => captive?.task.kind === 'keeper' && captive.task.keeper === enemy

export const openSlab = ({ captive }: Battle, events: BattleEvents) => {
  if (captive?.cell.place !== 'underSlab') return
  captive.isWallBroken = true
  events.wallBroken = { ...captive.cell.wall }
}

const isLeavingSlab = ({ cell, barsFree }: Captive, barsBefore: number) => cell.place === 'underSlab' && barsBefore < barsUntilGone && barsFree >= barsUntilGone

const celebrate = (captive: Captive, player: Point, bars: number, events: BattleEvents) => {
  const barsBefore = captive.barsFree
  captive.barsFree += bars
  if (barsBefore < barsUntilNamed && captive.barsFree >= barsUntilNamed) events.heroNamed = captive.hero
  if (isLeavingSlab(captive, barsBefore)) events.carriedOff = { ...player }
}

const keepOutside = (position: Point, { x, z }: Point, reach: number) => {
  const distance = Math.hypot(position.x - x, position.z - z)
  if (distance >= reach) return
  const out = distance > 0.001 ? { x: (position.x - x) / distance, z: (position.z - z) / distance } : { x: 0, z: 1 }
  Object.assign(position, { x: x + out.x * reach, z: z + out.z * reach })
}

const setFree = (battle: Battle, captive: Captive, events: BattleEvents) => {
  Object.assign(captive, { isFree: true, isBeside: false, share: 1 })
  battle.heroesFreed = [...battle.heroesFreed, captive.hero]
  events.heroFreed = captive.hero
}

export const tendCaptive = (battle: Battle, player: Player, from: number, to: number, events: BattleEvents) => {
  const { captive } = battle
  if (!captive) return
  if (captive.isFree) return celebrate(captive, player.position, to - from, events)
  const { advance, solidReach, workReach = nearReach } = rescueOf(captive)
  const isOnBeat = Math.floor(to * beatsPerBar) > Math.floor(from * beatsPerBar)
  captive.isNear = distanceBetween(player.position, captive.cell.centre) < (captive.isMet ? workReach : nearReach)
  captive.isMet ||= captive.isNear
  const isDone = advance({ battle, captive, player, from, to, isOnBeat, events })
  if (solidReach && captive.share < 1) keepOutside(player.position, captive.cell.centre, solidReach)
  if (!isOnBeat) return
  if (isDone) return setFree(battle, captive, events)
  if (captive.isBeside || captive.share > captive.shareOnLastBeat) events.captiveStirred = Math.min(stirsUntilFree - 1, Math.floor(captive.share * stirsUntilFree))
  captive.shareOnLastBeat = captive.share
}

export const isMissingWeapon = ({ loadout }: Battle, { needs }: Captive) => Boolean(needs && !loadout[needs])
