import type { HeroId } from './heroes'
import { hiddenCellOf, type HiddenCell } from './hiddenCell'
import { sealedMapOf } from './mapOf'
import { distanceBetween, type Point } from './maths'
import { currentLevel, currentRealm } from './progress'
import type { Battle, BattleEvents } from './state'
import { twistOf } from './twists/twistList'

export type Captive = { hero: HeroId; cell: HiddenCell; isWallBroken: boolean; isBeside: boolean; barsBeside: number; isFree: boolean; barsFree: number }

export const barsToFree = 2
export const barsUntilNamed = 1.25
export const barsUntilGone = 2.25

const breakingReach = 4.6
export const besideReach = 3.2
const beatsPerBar = 4

export const hideCaptive = (battle: Battle) => {
  const { hiddenHero } = currentLevel(battle)
  const isHere = hiddenHero?.realm === currentRealm(battle).id && !battle.heroesFreed.includes(hiddenHero.hero)
  battle.captive = isHere ? { hero: hiddenHero.hero, cell: hiddenCellOf(sealedMapOf(battle)), isWallBroken: false, isBeside: false, barsBeside: 0, isFree: false, barsFree: 0 } : null
}

export const canBreakWall = (battle: Battle, player: Point) => twistOf(battle)?.opensCell?.(battle, player) ?? true

export const breakCellWall = (battle: Battle, player: Point, events: BattleEvents) => {
  const { captive } = battle
  if (!captive || captive.isWallBroken || captive.cell.isSlab || distanceBetween(player, captive.cell.wall) > breakingReach || !canBreakWall(battle, player)) return
  captive.isWallBroken = true
  events.wallBroken = { ...captive.cell.wall }
}

export const openSlab = ({ captive }: Battle, events: BattleEvents) => {
  if (!captive?.cell.isSlab) return
  captive.isWallBroken = true
  events.wallBroken = { ...captive.cell.wall }
}

const isLeavingSlab = ({ cell, barsFree }: Captive, barsBefore: number) => cell.isSlab && barsBefore < barsUntilGone && barsFree >= barsUntilGone

export const tendCaptive = (battle: Battle, player: Point, from: number, to: number, events: BattleEvents) => {
  const { captive } = battle
  if (!captive?.isWallBroken) return
  if (captive.isFree) {
    const barsBefore = captive.barsFree
    captive.barsFree += to - from
    if (barsBefore < barsUntilNamed && captive.barsFree >= barsUntilNamed) events.heroNamed = captive.hero
    if (isLeavingSlab(captive, barsBefore)) events.carriedOff = { ...player }
    return
  }
  captive.isBeside = distanceBetween(player, captive.cell.centre) < besideReach
  captive.barsBeside = Math.max(0, captive.barsBeside + (captive.isBeside ? to - from : from - to))
  const isOnBeat = Math.floor(to * beatsPerBar) > Math.floor(from * beatsPerBar)
  if (!captive.isBeside || !isOnBeat) return
  if (captive.barsBeside < barsToFree) {
    events.captiveStirred = Math.floor(captive.barsBeside * beatsPerBar)
    return
  }
  captive.isFree = true
  captive.isBeside = false
  battle.heroesFreed = [...battle.heroesFreed, captive.hero]
  events.heroFreed = captive.hero
}
