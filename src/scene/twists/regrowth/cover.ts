import { Color, Group, InstancedMesh, Matrix4, MeshLambertMaterial } from 'three'
import { colours, patchAt, patchCount, patchesAcross, patchSize } from '../../../world/twists/regrowth/sheet'
import type { RealmMap } from '../../../world/realmMap'
import { looks } from '../../looks'
import { hashAt } from '../../world/random'
import { layTiles, type Tile } from '../../world/tiles'
import type { GreenColours } from './colours'
import { createCover, createFlowers, createTuft } from './plants'

const patchesPerSector = 9
const ragged = 2
const padHeight = 0.02
export const healing = 4
export const healingSteps = 3
const risingSeconds = 0.4
const tuftShare = 0.5
const flowerShare = 0.3

type Spot = { tile: Tile; index: number; sector: Sector; isWet: boolean; hasTuft: boolean; hasFlower: boolean }
type Sector = { cover: InstancedMesh; tufts: InstancedMesh; flowers: InstancedMesh; green: number }

const sectorOf = (patch: number) => `${Math.floor((patch % patchesAcross) / patchesPerSector)},${Math.floor(patch / patchesAcross / patchesPerSector)}`

const spotsByPatch = (map: RealmMap) => {
  const patches = new Map<number, Tile[]>()
  for (const tile of layTiles(map)) {
    if (tile.kind === 'mountain' || tile.kind === 'deepWater') continue
    const jitterX = (hashAt(tile.x, tile.z) - 0.5) * ragged
    const jitterZ = (hashAt(tile.z, tile.x) - 0.5) * ragged
    const patch = patchAt({ x: tile.x + jitterX, z: tile.z + jitterZ })
    if (patch < 0) continue
    const tiles = patches.get(patch)
    if (tiles) tiles.push(tile)
    else patches.set(patch, [tile])
  }
  return patches
}

export const createSheetCover = (map: RealmMap) => {
  const group = new Group()
  const matrix = new Matrix4()
  const coverMaterial = new MeshLambertMaterial()
  const plantMaterial = new MeshLambertMaterial({ flatShading: true })
  const byPatch = spotsByPatch(map)
  const coverShape = createCover()
  const tuftShape = createTuft()
  const flowerShape = createFlowers()
  const shade = new Color()
  const ashColour = new Color(looks[map.realm.id].theme.tiles.path)
  const shown = new Uint8Array(patchCount)
  const rising = new Map<number, number>()
  const spots = new Map<number, Spot[]>()
  const bySector = new Map<string, [number, Tile[]][]>()
  for (const [patch, tiles] of byPatch) {
    const key = sectorOf(patch)
    const list = bySector.get(key) ?? []
    list.push([patch, tiles])
    bySector.set(key, list)
  }

  const place = ({ tile, index, sector, isWet, hasTuft, hasFlower }: Spot, grown: number, isBloomed: boolean, hasGrass: boolean) => {
    const y = isWet ? padHeight : tile.top
    const wide = isWet ? 0.62 : 1
    const set = (mesh: InstancedMesh, across: number, up: number, yaw = 0) =>
      mesh.setMatrixAt(index, matrix.makeRotationY(yaw).scale({ x: across, y: up, z: across } as never).setPosition(tile.x, y, tile.z))
    set(sector.cover, grown > 0 ? wide : 0, grown > 0 ? 1 : 0)
    const tuft = hasTuft && !isWet && hasGrass ? grown : 0
    set(sector.tufts, tuft, tuft, tile.x * 3.1)
    const flower = hasFlower && !isWet && isBloomed ? grown : 0
    set(sector.flowers, flower, flower, tile.z * 2.3)
    sector.cover.instanceMatrix.needsUpdate = true
    sector.tufts.instanceMatrix.needsUpdate = true
    sector.flowers.instanceMatrix.needsUpdate = true
  }

  for (const list of bySector.values()) {
    const count = list.reduce((sum, [, tiles]) => sum + tiles.length, 0)
    const sector: Sector = {
      cover: new InstancedMesh(coverShape, coverMaterial, count),
      tufts: new InstancedMesh(tuftShape, plantMaterial, count),
      flowers: new InstancedMesh(flowerShape, plantMaterial, count),
      green: 0,
    }
    let index = 0
    for (const [patch, tiles] of list) {
      const ofPatch = tiles.map((tile) => ({ tile, index: index++, sector, isWet: tile.kind === 'shallowWater', hasTuft: hashAt(tile.x + 7, tile.z) < tuftShare, hasFlower: hashAt(tile.x, tile.z + 7) < flowerShare }))
      spots.set(patch, ofPatch)
    }
    const meshes = [sector.cover, sector.tufts, sector.flowers]
    for (const spot of list.flatMap(([patch]) => spots.get(patch)!)) place(spot, 1, true, true)
    for (const mesh of meshes) {
      mesh.computeBoundingSphere()
      mesh.boundingSphere!.radius += patchSize
      mesh.visible = false
      group.add(mesh)
    }
    for (const spot of list.flatMap(([patch]) => spots.get(patch)!)) place(spot, 0, false, false)
  }

  const tint = (spot: Spot, state: number, palette: GreenColours) => {
    const light = 0.88 + hashAt(spot.tile.z + 3, spot.tile.x) * 0.24
    const set = (mesh: InstancedMesh, colour: Color) => {
      mesh.setColorAt(spot.index, shade.copy(colour).multiplyScalar(light))
      mesh.instanceColor!.needsUpdate = true
    }
    const full = spot.isWet ? palette.pad : state === colours.bloomed ? palette.bloom : palette.cover
    if (state >= healing) mixed.copy(ashColour).lerp(full, (state - healing + 1) / (healingSteps + 1))
    set(spot.sector.cover, state >= healing ? mixed : full)
    set(spot.sector.tufts, palette.blade)
    set(spot.sector.flowers, palette.flower)
  }

  const mixed = new Color()
  const isCovered = (state: number) => state === colours.green || state === colours.bloomed || state >= healing
  const isGrown = (state: number) => state === colours.green || state === colours.bloomed

  return {
    group,
    update(wanted: (patch: number) => number, palette: GreenColours, seconds: number, isCalm: boolean) {
      for (const [patch, ofPatch] of spots) {
        const state = wanted(patch)
        const before = shown[patch]
        if (state === before) continue
        shown[patch] = state
        const { sector } = ofPatch[0]
        sector.green += Number(isCovered(state)) - Number(isCovered(before))
        sector.cover.visible = sector.tufts.visible = sector.flowers.visible = sector.green > 0
        const sprouts = isGrown(state) && !isGrown(before) && !isCalm
        for (const spot of ofPatch) {
          if (!isCovered(state)) place(spot, 0, false, false)
          else {
            tint(spot, state, palette)
            if (!sprouts) place(spot, 1, state === colours.bloomed, isGrown(state))
          }
        }
        if (sprouts) rising.set(patch, 0)
        else if (!isGrown(state)) rising.delete(patch)
      }
      for (const [patch, age] of rising) {
        const share = Math.min(1, (age + seconds) / risingSeconds)
        const grown = share * (1.6 - 0.6 * share)
        for (const spot of spots.get(patch)!) place(spot, grown, shown[patch] === colours.bloomed, true)
        if (share >= 1) rising.delete(patch)
        else rising.set(patch, age + seconds)
      }
    },
  }
}
