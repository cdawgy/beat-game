import { distanceBetween, type Point } from './maths'
import type { Player } from './player'
import { pullGain } from './relics'
import type { Battle, Pickup } from './state'

const pickupRange = 5
const powerRange = 2.4
const touchDistance = 0.9
const recoilSpeed = -9
const chaseAcceleration = 62
const mostPickups = 380

export const dropPickup = (battle: Battle, kind: Pickup['kind'], position: Point, value: number, power?: Pickup['power']) => {
  const gems = battle.pickups.filter((pickup) => pickup.kind === 'gem')
  if (kind === 'gem' && gems.length >= mostPickups) {
    gems[Math.floor(Math.random() * gems.length)].value += value
    return
  }
  battle.pickups.push({ kind, position: { ...position }, value, chaseSpeed: recoilSpeed, isChasing: false, power, droppedAtBar: battle.previousBar })
}

export const collectPickups = (battle: Battle, player: Player, seconds: number) => {
  const collected: Pickup[] = []
  const reach = pickupRange * battle.boosts.pickupRange * pullGain(battle.loadout)
  battle.pickups = battle.pickups.filter((pickup) => {
    const distance = distanceBetween(pickup.position, player.position) || 0.001
    if (distance < (pickup.power ? powerRange : reach)) pickup.isChasing = true
    if (!pickup.isChasing) return true
    pickup.chaseSpeed += chaseAcceleration * seconds
    const step = pickup.chaseSpeed * seconds
    if (distance - step < touchDistance) {
      collected.push(pickup)
      return false
    }
    pickup.position.x += ((player.position.x - pickup.position.x) / distance) * step
    pickup.position.z += ((player.position.z - pickup.position.z) / distance) * step
    return true
  })
  return collected
}

export const drawInTreasure = (battle: Battle) => {
  battle.pickups.forEach((pickup) => {
    if (pickup.kind === 'gem' || pickup.kind === 'coin') pickup.isChasing = true
  })
}
