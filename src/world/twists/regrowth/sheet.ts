import { grid } from '../../mapFrame'
import { kindAt } from '../../mapOf'
import type { Point } from '../../maths'
import type { RealmMap } from '../../realmMap'

export const patchSize = 6
export const colours = { ash: 0, green: 1, bloomed: 2, wild: 3 } as const

const half = (grid.cellsAcross * grid.cellSize) / 2
export const patchesAcross = Math.ceil((half * 2) / patchSize)
export const patchCount = patchesAcross * patchesAcross

const lineOf = (along: number) => Math.floor((along + half) / patchSize)

export const patchAt = ({ x, z }: Point) => {
  const column = lineOf(x)
  const row = lineOf(z)
  return column < 0 || row < 0 || column >= patchesAcross || row >= patchesAcross ? -1 : row * patchesAcross + column
}

export const centreOfPatch = (patch: number): Point => ({
  x: ((patch % patchesAcross) + 0.5) * patchSize - half,
  z: (Math.floor(patch / patchesAcross) + 0.5) * patchSize - half,
})

export const sidesOfPatch = (patch: number) => {
  const column = patch % patchesAcross
  return [
    column > 0 ? patch - 1 : -1,
    column < patchesAcross - 1 ? patch + 1 : -1,
    patch - patchesAcross,
    patch + patchesAcross < patchCount ? patch + patchesAcross : -1,
  ]
}

export const patchesWithin = ({ x, z }: Point, reach: number) => {
  const found: number[] = []
  for (let row = Math.max(0, lineOf(z - reach)); row <= Math.min(patchesAcross - 1, lineOf(z + reach)); row++) {
    for (let column = Math.max(0, lineOf(x - reach)); column <= Math.min(patchesAcross - 1, lineOf(x + reach)); column++) {
      const patch = row * patchesAcross + column
      const centre = centreOfPatch(patch)
      if (Math.hypot(centre.x - x, centre.z - z) <= reach) found.push(patch)
    }
  }
  return found
}

export const countablePatches = (map: RealmMap) =>
  Uint8Array.from({ length: patchCount }, (_, patch) => {
    const kind = kindAt(map, centreOfPatch(patch))
    return kind === 'mountain' || kind === 'deepWater' ? 0 : 1
  })
