import { mapOf } from '../../../mapOf'
import type { Point } from '../../../maths'
import type { Battle } from '../../../state'
import { chooseHall, isOpenAt } from '../halls'
import { statuesOf } from '../state'
import { landmarkAt, type Objective } from './objective'
import { winStep } from './winStep'

export const tileSize = 4.4

const footReach = 0.5
const nearTheFloor = 12
const floorSizes = [{ columns: 3, rows: 3 }, { columns: 4, rows: 4 }, { columns: 5, rows: 4 }]

export type DanceTile = { position: Point; isLit: boolean }
export type DanceFloorState = { kind: 'danceFloor'; place: Point; tiles: DanceTile[]; isLaidThisSong: boolean; isOnFloor: boolean; hasGoneDark: boolean; isFinished: boolean }

export const danceFloorOf = (battle: Battle) => statuesOf(battle).objective as DanceFloorState

const offsetsOf = (step: number): Point[] => {
  const { columns, rows } = floorSizes[Math.min(step, floorSizes.length - 1)]
  return Array.from({ length: columns * rows }, (_, index) => ({ x: ((index % columns) - (columns - 1) / 2) * tileSize, z: (Math.floor(index / columns) - (rows - 1) / 2) * tileSize }))
}

const layFloor = (battle: Battle, player: Point): DanceFloorState => {
  const map = mapOf(battle)
  const offsets = offsetsOf(battle.quest.stepsDone)
  const place = chooseHall(map, player, offsets)
  const tiles = offsets.map(({ x, z }) => ({ position: { x: place.x + x, z: place.z + z }, isLit: false }))
  return { kind: 'danceFloor', place, tiles: tiles.filter(({ position }) => isOpenAt(map, position)), isLaidThisSong: true, isOnFloor: false, hasGoneDark: false, isFinished: false }
}

const isUnder = ({ x, z }: Point, { position }: DanceTile) => Math.max(Math.abs(x - position.x), Math.abs(z - position.z)) < tileSize / 2 + footReach

export const danceFloor: Objective = {
  begin: (battle, { position }) => layFloor(battle, position),
  advance(moment) {
    const { battle, player: { position }, events } = moment
    const floor = danceFloorOf(battle)
    if (floor.isFinished) return
    floor.isOnFloor = Math.hypot(position.x - floor.place.x, position.z - floor.place.z) < nearTheFloor
    for (const tile of floor.tiles) {
      if (tile.isLit || !isUnder(position, tile)) continue
      tile.isLit = true
      floor.hasGoneDark = false
      events.twist.push({ kind: 'tileLit', position: tile.position })
    }
    battle.quest.progressInStep = floor.tiles.filter(({ isLit }) => isLit).length / floor.tiles.length
    if (floor.tiles.some(({ isLit }) => !isLit)) return
    events.twist.push({ kind: 'floorLit', position: floor.place })
    floor.isFinished = true
    winStep(moment)
  },
  atHush({ battle }) {
    const floor = danceFloorOf(battle)
    if (floor.isFinished || floor.isLaidThisSong || floor.tiles.every(({ isLit }) => !isLit)) return
    floor.hasGoneDark = true
    floor.tiles.forEach((tile) => (tile.isLit = false))
  },
  atNextSong({ battle, player }) {
    const floor = danceFloorOf(battle)
    floor.isLaidThisSong = false
    if (floor.isFinished && !battle.quest.isComplete) statuesOf(battle).objective = { ...layFloor(battle, player.position), isLaidThisSong: false }
  },
  targets(battle) {
    const { place, isFinished } = danceFloorOf(battle)
    return landmarkAt(isFinished ? null : place)
  },
  tally(battle) {
    const { tiles } = danceFloorOf(battle)
    return `${tiles.filter(({ isLit }) => isLit).length} of ${tiles.length} tiles`
  },
  hint(battle, music) {
    const { isOnFloor, hasGoneDark, isLaidThisSong, isFinished } = danceFloorOf(battle)
    if (music === 'hush') return hasGoneDark ? 'Do not move. The floor went dark' : 'Do not move'
    if (isFinished) return 'It shines. The next one comes after the silence'
    if (hasGoneDark) return 'Light them all in one song'
    if (!isOnFloor) return 'Run to the dance floor'
    return music === 'lastCall' && !isLaidThisSong ? 'Hurry. It goes dark in the silence' : 'Step on every dark tile'
  },
}
