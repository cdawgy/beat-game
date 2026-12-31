import type { WeaponId } from '../arsenalTypes'
import { bodyOf, type CraftMoment } from '../combat'
import { kindAt, mapOf } from '../mapOf'
import { distanceBetween, headingBetween, type Point } from '../maths'
import type { Battle, Enemy, Flyer } from '../state'
import { closestTo, isStanding } from './targeting'

const mostFlyers = 150
const mostOfOneWeapon = 37
const firstGrip = 5
const gripGrowth = 16
const contactReach = 0.7
const homeReach = 1.1

type Launch = Pick<Flyer, 'weapon' | 'isEvolved' | 'position' | 'heading' | 'speed' | 'size' | 'damage' | 'secondsLeft'> & Partial<Pick<Flyer, 'hitsLeft' | 'target' | 'struck'>>

export const flyersOf = (battle: Battle, weapon: WeaponId) => battle.flyers.filter((flyer) => flyer.weapon === weapon)

export const launch = (battle: Battle, launched: Launch) => {
  if (battle.flyers.length >= mostFlyers || flyersOf(battle, launched.weapon).length >= mostOfOneWeapon) return
  battle.flyers.push({ hitsLeft: 1, target: null, struck: new Set(), ...launched, position: { ...launched.position }, age: 0, isReturning: false })
}

export const guideFlyers = ({ battle, seconds }: CraftMoment, weapon: WeaponId, guide: (flyer: Flyer) => void, finish?: (flyer: Flyer) => void) => {
  const flying = flyersOf(battle, weapon)
  if (!flying.length) return
  const map = mapOf(battle)
  for (const flyer of flying) {
    flyer.age += seconds
    flyer.secondsLeft -= seconds
    guide(flyer)
    flyer.position.x += flyer.heading.x * flyer.speed * seconds
    flyer.position.z += flyer.heading.z * flyer.speed * seconds
    if (kindAt(map, flyer.position) === 'mountain') flyer.secondsLeft = 0
    if (flyer.secondsLeft <= 0) finish?.(flyer)
  }
  battle.flyers = battle.flyers.filter((flyer) => flyer.secondsLeft > 0)
}

export const steerToward = (flyer: Flyer, goal: Point, seconds: number) => {
  const wanted = headingBetween(flyer.position, goal)
  const grip = 1 - Math.exp(-(firstGrip + flyer.age * gripGrowth) * seconds)
  const x = flyer.heading.x + (wanted.x - flyer.heading.x) * grip
  const z = flyer.heading.z + (wanted.z - flyer.heading.z) * grip
  const length = Math.hypot(x, z)
  flyer.heading = length < 0.05 ? wanted : { x: x / length, z: z / length }
}

export const flyHome = (flyer: Flyer, home: Point, seconds: number) => {
  steerToward(flyer, home, seconds)
  if (distanceBetween(flyer.position, home) < homeReach + flyer.speed * seconds) flyer.secondsLeft = 0
}

export const hunt = ({ battle, seconds }: CraftMoment, flyer: Flyer, sight: number, bite: (prey: Enemy) => void) => {
  if (!isStanding(battle, flyer.target)) flyer.target = closestTo(battle, flyer.position, sight, (enemy) => !flyer.struck.has(enemy))
  const prey = flyer.target
  if (!prey) return false
  steerToward(flyer, prey.position, seconds)
  if (distanceBetween(flyer.position, prey.position) > contactReach * flyer.size + bodyOf(prey) + (flyer.speed * seconds) / 2) return true
  flyer.struck.add(prey)
  flyer.target = null
  bite(prey)
  return true
}
