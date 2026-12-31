import { Group } from 'three'
import type { Captive } from '../../world/captive'
import type { HiddenCell } from '../../world/hiddenCell'
import type { Point } from '../../world/maths'
import { layTiles, type Tile } from './tiles'

const sinkDepth = 15
const sinkSeconds = 1.5

const looksDifferent = (sealed: Tile, opened: Tile) => sealed.kind !== opened.kind || sealed.top !== opened.top

export type RockCover = { kept: Tile[]; covering: Tile[]; floor: Tile[]; isCovering: (point: Point) => boolean }

export const liftRock = (sealed: Tile[], cell: HiddenCell): RockCover => {
  const opened = layTiles(cell.opened)
  const isAltered = sealed.map((tile, index) => looksDifferent(tile, opened[index]))
  const altered = new Set(sealed.filter((_, index) => isAltered[index]))
  const belongsToCover = (tile: Tile) => altered.has(tile) || tile.neighbours.some((other) => altered.has(other))
  const covering = sealed.filter(belongsToCover)
  const coveredPlaces = new Set([...altered].map(({ x, z }) => `${x},${z}`))
  return {
    kept: sealed.filter((tile) => !belongsToCover(tile)),
    covering,
    floor: opened.filter((_, index) => belongsToCover(sealed[index])),
    isCovering: ({ x, z }) => coveredPlaces.has(`${x},${z}`),
  }
}

export const createSinkingRock = (cover: Group[], floor: Group) => {
  const lid = new Group().add(...cover)
  const group = new Group().add(lid, floor)
  let sunk = 0

  return {
    group,
    update(captive: Captive | null, elapsed: number, seconds: number) {
      const isOpen = captive?.isWallBroken ?? false
      sunk = isOpen ? Math.min(1, sunk + seconds / sinkSeconds) : 0
      floor.visible = isOpen
      lid.visible = sunk < 1
      const rumble = isOpen ? Math.sin(elapsed * 62) * 0.09 * (1 - sunk) : 0
      lid.position.set(rumble, -sinkDepth * sunk * sunk, rumble)
    },
  }
}
