import { softened } from '../distanceField'
import { createNoise, layered, type Noise } from '../gradientNoise'
import { grid, mapRadius } from '../mapFrame'
import { clamp, distanceBetween, headingBetween, smoothstep, type Point } from '../maths'
import { placeObstacles } from '../obstaclePlacing'
import { centreOfCell, kindCodes, type RealmMap } from '../realmMap'
import type { RealmId } from '../realms'
import type { Realm } from '../realms/realm'
import { createRandom, type Random } from '../seededRandom'
import { recipeOf, type TerrainRecipe } from '../terrainRecipes'
import { lowestHill, measureRooms, terraced } from '../terrainShaping'

export type Island = { centre: Point; radius: number }
export type ClimbPlan = { islands: [Island, Island, Island]; summit: Island; fallsInWave: Uint8Array; slab: Island | null; summitWaves: number }

type Path = { from: Island; to: Island }
type Layout = { islands: ClimbPlan['islands']; summit: Island; paths: [Path, Path, Path] }
type Ground = { kinds: Uint8Array; islandUnder: Int8Array; pathUnder: Int8Array }

export const wavesPerIsland = 8
export const wavesOfIslands = 3 * wavesPerIsland
export const solidMiddleRadius = 13

type Crumbling = { waves: number; solidRadius: number }

const crumblingSummits: Partial<Record<RealmId, Crumbling>> = {
  cloudHarbour: { waves: 3, solidRadius: 19 },
  stormTemple: { waves: 3, solidRadius: 17 },
  gatesOfDawn: { waves: 5, solidRadius: solidMiddleRadius },
}
const summitCracks = { scale: 9, reach: 2.5 }
const doorLaneHalfWidth = 6.5
const crumblesBeyondRim = 16

const islandRadius = 34
const summitRadius = 27
const pathWidth = 9
const pathMouth = { extraWidth: 5, length: 12 }
const pathLength = { least: 30, most: 45 }
const risePerIsland = 3
const sidewaysSpread = 26
const outline = { scale: 24, reach: 6, calmBesidePath: 10, inFullFromPath: 30 }
const cracks = { scale: 17, reach: 13 }
const hillsBesidePath = { begin: 5, areFull: 18 }
const hillsFadeBeyondEdge = 14
const startBehindCentre = 18
const gateUpThePath = 6
const summitInset = 5
const arrivalClearing = 5
const slabPlace = { island: 1, fromCentre: 21, radius: 5.4, levelAround: 3 }
export const lastWaveBeforeSlab = (slabPlace.island + 1) * wavesPerIsland
const obstaclesShare = (islandRadius / mapRadius) ** 2
const nowhere = -1

const placeOf = (cell: number): Point => ({ x: centreOfCell(grid, cell % grid.cellsAcross), z: centreOfCell(grid, Math.floor(cell / grid.cellsAcross)) })

const edgeToward = ({ centre, radius }: Island, target: Point): Point => {
  const heading = headingBetween(centre, target)
  return { x: centre.x + heading.x * radius, z: centre.z + heading.z * radius }
}

const distanceToPath = ({ from, to }: Path, { x, z }: Point) => {
  const heading = headingBetween(from.centre, to.centre)
  const walked = clamp((x - from.centre.x) * heading.x + (z - from.centre.z) * heading.z, 0, distanceBetween(from.centre, to.centre))
  return distanceBetween({ x, z }, { x: from.centre.x + heading.x * walked, z: from.centre.z + heading.z * walked })
}

const pathWidthAt = ({ from, to }: Path, point: Point) => {
  const beyondIslands = Math.min(...[from, to].map(({ centre, radius }) => distanceBetween(point, centre) - radius))
  return pathWidth + 2 * pathMouth.extraWidth * (1 - smoothstep(0, pathMouth.length, beyondIslands))
}

const nearestPath = (paths: Path[], point: Point) => Math.min(...paths.map((path) => distanceToPath(path, point)))

const drawLayout = (random: Random): Layout => {
  const drawLength = () => pathLength.least + random() * (pathLength.most - pathLength.least)
  const drawSideways = () => (random() * 2 - 1) * sidewaysSpread
  const across = [drawSideways(), drawSideways(), drawSideways()]
  const stepNorth = (index: number) => Math.sqrt((islandRadius * 2 + drawLength()) ** 2 - (across[index + 1] - across[index]) ** 2)
  const second = stepNorth(0)
  const third = second + stepNorth(1)
  const last = third + islandRadius + drawLength() + summitRadius
  const middle = (last + summitRadius - islandRadius) / 2
  const islandAt = (index: number, north: number): Island => ({ centre: { x: across[index], z: middle - north }, radius: islandRadius })
  const islands: Layout['islands'] = [islandAt(0, 0), islandAt(1, second), islandAt(2, third)]
  const summit = { centre: { x: across[2], z: middle - last }, radius: summitRadius }
  return { islands, summit, paths: [{ from: islands[0], to: islands[1] }, { from: islands[1], to: islands[2] }, { from: islands[2], to: summit }] }
}

const paintGround = ({ islands, summit, paths }: Layout, noise: Noise): Ground => {
  const cells = grid.cellsAcross ** 2
  const ground: Ground = { kinds: new Uint8Array(cells).fill(kindCodes.deepWater), islandUnder: new Int8Array(cells).fill(nowhere), pathUnder: new Int8Array(cells).fill(nowhere) }
  for (let cell = 0; cell < cells; cell++) {
    const point = placeOf(cell)
    const calm = smoothstep(outline.calmBesidePath, outline.inFullFromPath, nearestPath(paths, point))
    const wobble = noise(point.x / outline.scale, point.z / outline.scale) * outline.reach * calm
    ground.islandUnder[cell] = islands.findIndex(({ centre, radius }) => distanceBetween(point, centre) < radius + wobble)
    ground.pathUnder[cell] = paths.findIndex((path) => distanceToPath(path, point) < pathWidthAt(path, point) / 2)
    const isSummit = distanceBetween(point, summit.centre) < summit.radius
    if (isSummit || ground.islandUnder[cell] !== nowhere || ground.pathUnder[cell] !== nowhere) ground.kinds[cell] = kindCodes.ground
  }
  return ground
}

const orderCracks = ({ islands, summit }: Layout, { islandUnder, pathUnder }: Ground, noise: Noise): Uint8Array => {
  const fallsInWave = new Uint8Array(islandUnder.length)
  islands.forEach((island, index) => {
    const { centre, radius } = island
    const arrival = index ? edgeToward(island, islands[index - 1].centre) : { x: centre.x, z: centre.z + radius }
    const wayOn = edgeToward(island, (islands[index + 1] ?? summit).centre)
    const holdsOut = new Map<number, number>()
    islandUnder.forEach((under, cell) => {
      if (under !== index) return
      const point = placeOf(cell)
      holdsOut.set(cell, distanceBetween(point, arrival) - distanceBetween(point, wayOn) + noise(point.x / cracks.scale, point.z / cracks.scale) * cracks.reach)
    })
    const inOrder = [...holdsOut.keys()].sort((a, b) => holdsOut.get(a)! - holdsOut.get(b)!)
    inOrder.forEach((cell, rank) => (fallsInWave[cell] = index * wavesPerIsland + 1 + Math.floor((rank / inOrder.length) * wavesPerIsland)))
  })
  pathUnder.forEach((under, cell) => {
    if (under !== nowhere && under < islands.length - 1 && islandUnder[cell] === nowhere) fallsInWave[cell] = (under + 1) * wavesPerIsland + 1
  })
  return fallsInWave
}

const crumbleSummit = ({ summit }: Layout, kinds: Uint8Array, fallsInWave: Uint8Array, noise: Noise, { waves, solidRadius }: Crumbling) => {
  for (let cell = 0; cell < kinds.length; cell++) {
    const point = placeOf(cell)
    const fromCentre = distanceBetween(point, summit.centre)
    const isInDoorLane = Math.abs(point.x - summit.centre.x) < doorLaneHalfWidth
    if (fromCentre < Math.max(solidRadius, solidMiddleRadius) || fromCentre > summit.radius + crumblesBeyondRim || isInDoorLane || fallsInWave[cell]) continue
    if (fromCentre > summit.radius && kinds[cell] !== kindCodes.deepWater) continue
    const ragged = fromCentre + noise(point.x / summitCracks.scale, point.z / summitCracks.scale) * summitCracks.reach
    const share = clamp((summit.radius - ragged) / (summit.radius - solidRadius), 0, 0.999)
    fallsInWave[cell] = wavesOfIslands + 1 + Math.floor(share * waves)
  }
}

const placeSlab = ({ islands, summit }: Layout, random: Random): Island => {
  const { centre } = islands[slabPlace.island]
  const wayOn = headingBetween(centre, (islands[slabPlace.island + 1] ?? summit).centre)
  const side = random() < 0.5 ? 1 : -1
  return { centre: { x: centre.x - wayOn.z * side * slabPlace.fromCentre, z: centre.z + wayOn.x * side * slabPlace.fromCentre }, radius: slabPlace.radius }
}

const outlastIsland = (slab: Island, fallsInWave: Uint8Array) =>
  fallsInWave.forEach((wave, cell) => {
    if (wave && distanceBetween(placeOf(cell), slab.centre) < slab.radius) fallsInWave[cell] = lastWaveBeforeSlab + 1
  })

const levelAt = ({ paths }: Layout, z: number) =>
  paths.reduce((level, { from, to }) => level + risePerIsland * smoothstep(from.centre.z - from.radius, to.centre.z + to.radius, z), 0)

const raiseIslands = (layout: Layout, kinds: Uint8Array, start: Point, slab: Island | null, { rise, tallestHill, terraces }: TerrainRecipe): Float32Array => {
  const { islands, paths } = layout
  const isHill = new Uint8Array(kinds.length)
  const heights = new Float32Array(kinds.length)
  for (let cell = 0; cell < kinds.length; cell++) {
    const point = placeOf(cell)
    const beyondEdge = Math.min(...islands.map(({ centre, radius }) => distanceBetween(point, centre) - radius))
    const fromSlab = slab ? distanceBetween(point, slab.centre) - slabPlace.levelAround : Infinity
    const keptFlat = Math.min(nearestPath(paths, point), distanceBetween(point, start), fromSlab)
    const hills = smoothstep(hillsBesidePath.begin, hillsBesidePath.areFull, keptFlat) * (1 - smoothstep(0, hillsFadeBeyondEdge, beyondEdge))
    const hill = hills && terraced(clamp(rise(point.x, point.z), 0, 1), terraces) * tallestHill * hills
    heights[cell] = levelAt(layout, point.z) + hill
    isHill[cell] = Number(hill >= lowestHill)
  }
  for (let cell = 0; cell < kinds.length; cell++) if (isHill[cell] && kinds[cell] === kindCodes.ground) kinds[cell] = kindCodes.hill
  return softened(softened(heights, grid.cellsAcross), grid.cellsAcross)
}

export const planClimb = (seed: string, realm: Realm, realmIndex: number): RealmMap => {
  const random = createRandom(`${seed}:${realmIndex}:climb`)
  const layout = drawLayout(random)
  const { islands, summit } = layout
  const recipe = recipeOf(realm.terrain, random)
  const ground = paintGround(layout, layered(createNoise(random), 2))
  const { kinds } = ground
  const cracking = layered(createNoise(random), 2)
  const fallsInWave = orderCracks(layout, ground, cracking)
  const crumbling = crumblingSummits[realm.id]
  if (crumbling) crumbleSummit(layout, kinds, fallsInWave, cracking, crumbling)
  const start = { x: islands[0].centre.x, z: islands[0].centre.z + startBehindCentre }
  const slab = realm.hidesSlab ? placeSlab(layout, createRandom(`${seed}:${realmIndex}:slab`)) : null
  if (slab) outlastIsland(slab, fallsInWave)
  const rooms = measureRooms(kinds)
  const heights = raiseIslands(layout, kinds, start, slab, recipe)
  const { x, z } = summit.centre
  const corridorEntrance = { x, z: islands[2].centre.z - islandRadius - gateUpThePath }
  const obstacles = islands.flatMap((island, index) => {
    const wayOn = edgeToward(island, (islands[index + 1] ?? summit).centre)
    const arrivals = index ? [{ position: edgeToward(island, islands[index - 1].centre), radius: arrivalClearing }] : []
    if (slab && index === slabPlace.island) arrivals.push({ position: slab.centre, radius: slab.radius })
    const area = { centre: island.centre, reach: island.radius }
    return placeObstacles(Math.round(recipe.obstacles * obstaclesShare), kinds, rooms, { start, mouth: wayOn, corridorEntrance }, arrivals, [], random, area)
  })
  return {
    realm, realmIndex, seed, radius: Math.max(...islands.map(({ centre, radius }) => Math.abs(centre.z) + radius)), ...grid, kinds, heights, rooms,
    start, landmarks: [], shrines: [], obstacles, corridorEntrance, corridorWidth: pathWidth,
    arena: { position: summit.centre, radius: summit.radius }, arenaEntrance: { x, z: z + summitRadius - summitInset }, exit: { x, z: z - summitRadius + summitInset },
    climb: { islands, summit, fallsInWave, slab, summitWaves: crumbling?.waves ?? 0 },
  }
}
