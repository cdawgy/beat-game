import { clamp, distanceBetween, type Point } from '../../maths'
import type { Landmark } from '../../realmMap'
import { centreOfPatch, colours, patchesWithin } from './sheet'

export const fieldReach = 18
export const strip = { halfWidth: 7, halfLength: 30, parts: 3 }
export const shareToBloom = 0.7

export type Part = { centre: Point; patches: number[]; isBloomed: boolean }
export type Field = { centre: Point; isStrip: boolean; parts: Part[]; isBloomed: boolean; hasTurnedGreen: boolean; wasThreatened: boolean; hasWithered: boolean }

const roundParts = (centre: Point, countable: Uint8Array): Part[] => [
  { centre, patches: patchesWithin(centre, fieldReach).filter((patch) => countable[patch]), isBloomed: false },
]

const stripParts = (centre: Point, countable: Uint8Array): Part[] => {
  const length = (strip.halfLength * 2) / strip.parts
  const inStrip = patchesWithin(centre, Math.hypot(strip.halfWidth, strip.halfLength)).filter((patch) => {
    const { x, z } = centreOfPatch(patch)
    return countable[patch] && Math.abs(x - centre.x) <= strip.halfWidth && Math.abs(z - centre.z) <= strip.halfLength
  })
  return Array.from({ length: strip.parts }, (_, part) => {
    const from = centre.z - strip.halfLength + part * length
    const patches = inStrip.filter((patch) => clamp(Math.floor((centreOfPatch(patch).z - centre.z + strip.halfLength) / length), 0, strip.parts - 1) === part)
    return { centre: { x: centre.x, z: from + length / 2 }, patches, isBloomed: false }
  })
}

export const planFields = (landmarks: Landmark[], isStrip: boolean, countable: Uint8Array): Field[] =>
  landmarks.map(({ position }) => ({
    centre: { ...position }, isStrip, parts: (isStrip ? stripParts : roundParts)(position, countable),
    isBloomed: false, hasTurnedGreen: false, wasThreatened: false, hasWithered: false,
  }))

export const shareOfPart = ({ patches, isBloomed }: Part, sheet: Uint8Array) => {
  if (isBloomed || !patches.length) return 1
  let green = 0
  for (const patch of patches) if (sheet[patch] === colours.green || sheet[patch] === colours.bloomed) green++
  return green / patches.length
}

export const unbloomedParts = (fields: Field[]) => fields.flatMap((field) => field.parts.filter((part) => !part.isBloomed))

export const nearestFirst = <Each extends { centre: Point }>(items: Each[], point: Point) =>
  [...items].sort((a, b) => distanceBetween(a.centre, point) - distanceBetween(b.centre, point))

export const distanceToField = ({ centre, isStrip }: Field, point: Point) => {
  if (!isStrip) return Math.max(0, distanceBetween(centre, point) - fieldReach)
  return Math.hypot(Math.max(0, Math.abs(point.x - centre.x) - strip.halfWidth), Math.max(0, Math.abs(point.z - centre.z) - strip.halfLength))
}
