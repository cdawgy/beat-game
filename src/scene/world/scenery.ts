import { Group } from 'three'
import { heightAt } from '../../world/mapOf'
import { distanceBetween, type Point } from '../../world/maths'
import type { MapObstacle, RealmMap } from '../../world/realmMap'
import type { Quest } from '../../world/quest'
import { scatterProp, type Placement, type PropMaterials } from './instances'
import type { Prop } from './parts'
import { createRandom, between, type Random } from './random'
import type { Footing, Scatter, Theme } from './themes'
import { arenaReachOf, isWalkableLand, isWaterKind, type Tile } from './tiles'

const obstacleGirth = { large: 1.7, small: 0.8 }
const jitter = 0.8

const createObstacles = (map: RealmMap, obstacles: MapObstacle[], factories: (() => Prop)[], materials: PropMaterials) => {
  const group = new Group()
  factories.forEach((create, choice) => {
    const placements = obstacles
      .filter((_, index) => index % factories.length === choice)
      .map(({ position, turn, radius, isLarge }) => ({
        x: position.x,
        y: heightAt(map, position),
        z: position.z,
        turn: isLarge ? Math.sin(turn) * 0.6 : turn,
        size: radius / obstacleGirth[isLarge ? 'large' : 'small'],
      }))
    group.add(scatterProp(create(), materials, placements))
  })
  return group
}

const footings: Record<Footing, (tile: Tile) => boolean> = {
  open: (tile) => isWalkableLand(tile.kind),
  shore: (tile) => isWalkableLand(tile.kind) && tile.neighbours.some((other) => isWaterKind(other.kind)),
  wall: (tile) => tile.kind === 'mountain' && tile.neighbours.some((other) => other.kind !== 'mountain'),
  crag: (tile) => tile.kind === 'mountain',
}

const sacredPlaces = (map: RealmMap, quest: Quest) => [
  ...map.landmarks,
  ...map.shrines.map((position) => ({ position, radius: 5 })),
  ...quest.beacons,
  ...quest.drums,
  ...(quest.wisp?.restingPlaces ?? []).map((position) => ({ position, radius: 4 })),
  { position: map.start, radius: 5 },
]

const isKeptClear = (map: RealmMap, places: { position: Point; radius: number }[], tile: Tile) => {
  const inCorridor = Math.abs(tile.x - map.corridorEntrance.x) < map.corridorWidth / 2 + 3 && tile.z < map.corridorEntrance.z + 3 && tile.z > map.arenaEntrance.z - 3
  return inCorridor || distanceBetween(tile, map.arena.position) < arenaReachOf(map) + 6 || places.some(({ position, radius }) => distanceBetween(tile, position) < radius)
}

const placeScatter = (tiles: Tile[], random: Random, { chance, size, isAligned }: Scatter) => {
  const placements: (Placement & { tile: Tile })[] = []
  for (const tile of tiles) {
    if (random() > chance) continue
    placements.push({
      tile,
      x: tile.x + (isAligned ? 0 : between(random, -jitter, jitter)),
      y: tile.top,
      z: tile.z + (isAligned ? 0 : between(random, -jitter, jitter)),
      turn: isAligned ? 0 : random() * Math.PI * 2,
      size: between(random, ...size) * (tile.hidesWalkable ? 0.45 : 1),
    })
  }
  return placements
}

const standsAnywhere = () => false

export const createScenery = (map: RealmMap, quest: Quest, tiles: Tile[], theme: Theme, materials: PropMaterials, isOnCover: (point: Point) => boolean = standsAnywhere, crackedWall?: Point) => {
  const random = createRandom(977 + map.realmIndex)
  const places = sacredPlaces(map, quest)
  const free = tiles.filter((tile) => !isKeptClear(map, places, tile))
  const hidesCracks = (tile: Tile) => Boolean(crackedWall && theme.clearAtCrackedWall && distanceBetween(tile, crackedWall) < theme.clearAtCrackedWall)
  const byFooting = new Map<Footing, Tile[]>()
  const tilesOn = (footing: Footing) => {
    const known = byFooting.get(footing) ?? free.filter(footings[footing])
    byFooting.set(footing, known)
    return known
  }
  const group = new Group()
  const onCover = new Group()
  const large = map.obstacles.filter((obstacle) => obstacle.isLarge)
  const small = map.obstacles.filter((obstacle) => !obstacle.isLarge)
  group.add(createObstacles(map, large, theme.large, materials), createObstacles(map, small, theme.small, materials))
  for (const scatter of theme.scenery) {
    const placements = placeScatter(tilesOn(scatter.on), random, scatter).filter(({ tile }) => !hidesCracks(tile))
    const prop = scatter.create()
    group.add(scatterProp(prop, materials, placements.filter(({ tile }) => !isOnCover(tile))))
    onCover.add(scatterProp(prop, materials, placements.filter(({ tile }) => isOnCover(tile))))
  }
  return { group, onCover }
}
