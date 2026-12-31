import { isLarge, isMiniBoss } from './creatures'
import { heroOf } from './heroes'
import type { Point } from './maths'
import { dropPickup } from './pickups'
import { currentRealm } from './progress'
import { worthGain } from './relics'
import type { Battle, Enemy } from './state'

const coinsInPile = 10
const pileSpread = 3.5
const miniBossGold = 8
const largeEnemyGold = 1
const largeEnemyChance = 0.3
const shrineGold = 6
const stepGold = 5

export const earnGold = (battle: Battle, value: number) => {
  const earned = Math.floor(value * battle.boosts.gold * worthGain(battle.loadout) * (heroOf(battle).goldShare ?? 1) + Math.random())
  battle.gold += earned
  return earned
}

const dropPile = (battle: Battle, centre: Point, total: number, coins: number, spread: number) => {
  for (let coin = 0; coin < coins; coin++) {
    const angle = (coin / coins) * Math.PI * 2
    const share = Math.floor(((coin + 1) * total) / coins) - Math.floor((coin * total) / coins)
    if (share > 0) dropPickup(battle, 'coin', { x: centre.x + Math.sin(angle) * spread, z: centre.z + Math.cos(angle) * spread }, share)
  }
}

export const dropBossGold = (battle: Battle, position: Point) => dropPile(battle, position, currentRealm(battle).bossGold, coinsInPile, pileSpread)

export const dropShrineGold = (battle: Battle, shrine: Point) => dropPile(battle, shrine, shrineGold, 3, 1.8)

export const dropStepGold = (battle: Battle, player: Point) => dropPile(battle, player, stepGold, stepGold, 4)

export const dropEnemyGold = (battle: Battle, enemy: Enemy) => {
  if (isMiniBoss(enemy)) dropPile(battle, enemy.position, miniBossGold, 4, 2.6)
  else if (isLarge(enemy) && Math.random() < largeEnemyChance) dropPickup(battle, 'coin', enemy.position, largeEnemyGold)
}
