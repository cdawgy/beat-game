import type { HiddenCell } from '../../hiddenCell'
import type { Point } from '../../maths'
import type { RealmMap } from '../../realmMap'
import { createRandom } from '../../seededRandom'
import { cutOffCells, isInWall, walledMap, type Wall } from './walls'

export const hallSize = 44
export const planCount = 3
const archWidth = 10
const thickness = 3
const standingShare = 0.55
const clearRadius = 16
const linesEachWay = 4

export type HedgeLine = [Wall, Wall]

const pieceLength = (hallSize - archWidth) / 2

const lineAt = (across: number, along: number, isNorthSouth: boolean): HedgeLine => {
  const piece = (start: number): Wall => {
    const middle = along + start + pieceLength / 2
    return isNorthSouth ? { x: across, z: middle, halfX: thickness / 2, halfZ: pieceLength / 2 } : { x: middle, z: across, halfX: pieceLength / 2, halfZ: thickness / 2 }
  }
  return [piece(0), piece(hallSize - pieceLength)]
}

const everyLine = (radius: number): HedgeLine[] => {
  const lines: HedgeLine[] = []
  for (let line = -linesEachWay + 1; line < linesEachWay; line++) {
    for (let hall = -linesEachWay; hall < linesEachWay; hall++) {
      for (const isNorthSouth of [true, false]) {
        const hedge = lineAt(line * hallSize, hall * hallSize, isNorthSouth)
        if (hedge.some(({ x, z }) => Math.hypot(x, z) < radius)) lines.push(hedge)
      }
    }
  }
  return lines
}

const clearOfCell = ({ wall, facing, centre }: HiddenCell): Point[] => [centre, ...[0, 8].map((out) => ({ x: wall.x + facing.x * out, z: wall.z + facing.z * out }))]

const keptClear = ({ start, shrines, corridorEntrance }: RealmMap, cell?: HiddenCell): Point[] => {
  const mouthZ = corridorEntrance.z + 12
  const corridor = [0, 4, 8, 12].map((north) => ({ x: corridorEntrance.x, z: mouthZ - north }))
  return [start, ...shrines, ...corridor, ...(cell ? clearOfCell(cell) : [])]
}

const isTooNear = (hedge: HedgeLine, points: Point[]) => hedge.some((wall) => points.some((point) => isInWall(wall, point, clearRadius)))

const withoutTraps = (map: RealmMap, lines: HedgeLine[]): Wall[] => {
  let standing = lines
  for (;;) {
    const walls = standing.flat()
    const lost = cutOffCells(map, walledMap(map, walls))
    if (!lost.length) return walls
    const open = standing.filter((hedge) => !hedge.some((wall) => lost.some((point) => isInWall(wall, point, 3))))
    standing = open.length < standing.length ? open : standing.slice(0, -4)
  }
}

export const planHedges = (map: RealmMap, cell?: HiddenCell): Wall[][] => {
  const clear = keptClear(map, cell)
  const lines = everyLine(map.radius).filter((hedge) => !isTooNear(hedge, clear))
  return Array.from({ length: planCount }, (_, plan) => {
    const random = createRandom(`${map.seed}:hedges:${plan}`)
    return withoutTraps(map, lines.filter(() => random() < standingShare))
  })
}

export const anotherPlan = (plan: number) => (plan + 1 + Math.floor(Math.random() * (planCount - 1))) % planCount
