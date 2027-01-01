import { damageShared } from './combat'
import { isBoss, isLarge, isMiniBoss } from './creatures'
import { heroOf } from './heroes'
import type { Point } from './maths'
import type { Battle, BattleEvents, Enemy } from './state'
import { isInView } from './view'
import { shuffle } from './maths'

export type LastingPowerId = 'fury' | 'frenzy' | 'swiftness' | 'aegis'
export type PowerId = LastingPowerId | 'blast'
export type PowersLeft = Record<LastingPowerId, number>
export type ComingBlast = { bar: number; isCalled: boolean }
type Power = { name: string; effect: string; colour: string; seconds: number }

export const powers: Record<PowerId, Power> = {
  blast: { name: 'Blast', effect: 'Hits everything in sight', colour: '#ff7a2e', seconds: 0 },
  fury: { name: 'Fury', effect: '25% more damage', colour: '#ff52b4', seconds: 10 },
  frenzy: { name: 'Frenzy', effect: 'Faster attacks', colour: '#ffe03d', seconds: 10 },
  swiftness: { name: 'Swiftness', effect: '30% faster', colour: '#3df0ff', seconds: 10 },
  aegis: { name: 'Aegis', effect: 'Nothing can hurt you', colour: '#c9a8ff', seconds: 5 },
}

export const powerIds = Object.keys(powers) as PowerId[]
export const lastingPowerIds: LastingPowerId[] = ['fury', 'frenzy', 'swiftness', 'aegis']
export const noPowers = (): PowersLeft => ({ fury: 0, frenzy: 0, swiftness: 0, aegis: 0 })

const beatsPerBar = 4
const leastBarsBeforeBlast = 0.12
const viewMargin = 1
const blastShare = { usual: 1, large: 0.6, miniBoss: 0.12, boss: 0.05 }
const drawPile = new WeakMap<Battle, PowerId[]>()

export const furyGain = ({ powersLeft }: Battle) => (powersLeft.fury > 0 ? 1.25 : 1)
export const frenzyHits = ({ powersLeft }: Battle) => (powersLeft.frenzy > 0 ? 2 : 0)
export const swiftnessGain = ({ powersLeft }: Battle) => (powersLeft.swiftness > 0 ? 1.3 : 1)
export const hasAegis = ({ powersLeft }: Battle) => powersLeft.aegis > 0

export const drawPower = (battle: Battle): PowerId => {
  const pile = drawPile.get(battle)?.length ? drawPile.get(battle)! : shuffle(powerIds)
  drawPile.set(battle, pile.slice(1))
  return pile[0]
}

export const secondsOfPower = (battle: Battle, power: PowerId) => powers[power].seconds * (heroOf(battle).powerShare ?? 1)

export const beatAfter = (bar: number) => Math.ceil(bar * beatsPerBar) / beatsPerBar

export const gainPower = (battle: Battle, power: PowerId, bar: number, events: BattleEvents) => {
  events.powersGained.push(power)
  if (power === 'blast') battle.blast ??= { bar: beatAfter(bar + leastBarsBeforeBlast), isCalled: false }
  else battle.powersLeft[power] = secondsOfPower(battle, power)
}

export const shareLost = (enemy: Enemy) => {
  if (isBoss(enemy)) return blastShare.boss
  if (isMiniBoss(enemy)) return blastShare.miniBoss
  return isLarge(enemy) ? blastShare.large : blastShare.usual
}

const setOffBlast = (battle: Battle, player: Point, events: BattleEvents) => {
  battle.blast = null
  battle.enemyShots = []
  events.blastAt = { ...player }
  for (const enemy of battle.enemies) {
    if (enemy.health <= 0 || !isInView(player, enemy.position, viewMargin)) continue
    const damage = damageShared(battle, enemy, enemy.fullHealth * shareLost(enemy))
    enemy.health -= damage
    enemy.secondsFlashing = 0.11
    events.hits.push({ position: { ...enemy.position }, damage, isCritical: true })
  }
}

export const waitForNextBeat = ({ blast }: Battle, bar: number) => {
  if (blast) blast.bar = beatAfter(bar)
}

export const spendPowers = (battle: Battle, player: Point, bar: number, soundLeadBars: number, seconds: number, events: BattleEvents) => {
  lastingPowerIds.forEach((power) => (battle.powersLeft[power] = Math.max(0, battle.powersLeft[power] - seconds)))
  const { blast } = battle
  if (!blast) return
  if (!blast.isCalled && bar + soundLeadBars >= blast.bar) {
    blast.isCalled = true
    events.blastCalledAtBar = blast.bar
  }
  if (bar >= blast.bar) setOffBlast(battle, player, events)
}
