import type { Battle, Enemy } from '../state'
import { traits } from '../creatures'
import { distanceBetween, headingBetween, type Point } from '../maths'

const mostSpotsWeighed = 16
const strideEachBeat = 2.4
const spotSpacing = 1.1

export const headingOf = (angle: number): Point => ({ x: Math.sin(angle), z: Math.cos(angle) })
export const angleOf = ({ x, z }: Point) => Math.atan2(x, z)
export const offsetFrom = (point: Point, heading: Point, distance: number): Point => ({ x: point.x + heading.x * distance, z: point.z + heading.z * distance })

export const isStanding = (battle: Battle, enemy: Enemy | null): enemy is Enemy => enemy !== null && enemy.health > 0 && battle.enemies.includes(enemy)

export const closestTo = (battle: Battle, point: Point, reach: number, isWanted: (enemy: Enemy) => boolean = () => true) => {
  let closest: Enemy | null = null
  let shortest = reach
  for (const enemy of battle.enemies) {
    const distance = distanceBetween(enemy.position, point)
    if (distance >= shortest || enemy.health <= 0 || !isWanted(enemy)) continue
    closest = enemy
    shortest = distance
  }
  return closest
}

const enemiesWithin = (battle: Battle, point: Point, reach: number) => battle.enemies.filter((enemy) => enemy.health > 0 && distanceBetween(enemy.position, point) < reach)

export const strongestNear = (battle: Battle, point: Point, reach: number, count: number) =>
  enemiesWithin(battle, point, reach)
    .sort((a, b) => b.health - a.health)
    .slice(0, count)

export const whereSoon = (enemy: Enemy, player: Point, beats: number): Point => {
  const { hop, comfortableDistance } = traits[enemy.kind]
  const pace = enemy.slowedSecondsLeft > 0 ? 1 - enemy.slowedShare : 1
  const travelled = Math.min(strideEachBeat * hop * pace * beats, Math.max(0, distanceBetween(enemy.position, player) - comfortableDistance - 1))
  return offsetFrom(enemy.position, headingBetween(enemy.position, player), travelled)
}

const countAround = (battle: Battle, point: Point, radius: number) =>
  battle.enemies.reduce((count, { position }) => count + (distanceBetween(position, point) < radius ? 1 : 0), 0)

export const thickestSpots = (battle: Battle, point: Point, reach: number, radius: number, count: number): Enemy[] => {
  const near = enemiesWithin(battle, point, reach)
  const interval = Math.max(1, near.length / mostSpotsWeighed)
  const weighed = Array.from({ length: Math.min(near.length, mostSpotsWeighed) }, (_, index) => near[Math.floor(index * interval)])
    .map((enemy) => ({ enemy, crowd: countAround(battle, enemy.position, radius) + enemy.health / 1000 }))
    .sort((a, b) => b.crowd - a.crowd)
  const chosen: Enemy[] = []
  for (const { enemy } of weighed) {
    if (chosen.length >= count) break
    if (chosen.every(({ position }) => distanceBetween(position, enemy.position) > radius * spotSpacing)) chosen.push(enemy)
  }
  return chosen
}

export const thickestHeading = (battle: Battle, point: Point, reach: number, countOnLine: (heading: Point) => number): Point | null => {
  const near = enemiesWithin(battle, point, reach)
  if (!near.length) return null
  const interval = Math.max(1, near.length / mostSpotsWeighed)
  let best: Point | null = null
  let most = -1
  for (let index = 0; index < near.length; index += interval) {
    const heading = headingBetween(point, near[Math.floor(index)].position)
    const count = countOnLine(heading)
    if (count <= most) continue
    most = count
    best = heading
  }
  return best
}
