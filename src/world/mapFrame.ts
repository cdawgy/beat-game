import type { Noise } from './gradientNoise'
import type { Point } from './maths'
import type { Landmark } from './realmMap'
import type { Random } from './seededRandom'

export type MapFrame = {
  start: Point
  mouth: Point
  corridorEntrance: Point
  arena: Landmark
  arenaEntrance: Point
  exit: Point
}

export const mapRadius = 150
export const grid = { cellSize: 1.5, cellsAcross: 336 }
export const corridorWidth = 12
export const startClearing = 13
export const mouthClearing = 12

const corridorLength = 45
const arenaRadius = 27
const entranceInset = 5
const wobble = 9
const averageEdge = mapRadius - wobble / 2
const startDistance = 116
const sidewaysSpread = 34

export const drawFrame = (random: Random): MapFrame => {
  const startX = (random() * 2 - 1) * sidewaysSpread
  const x = (random() * 2 - 1) * sidewaysSpread
  const entranceZ = -Math.sqrt(averageEdge ** 2 - x ** 2)
  const arenaZ = entranceZ - corridorLength - arenaRadius + entranceInset
  return {
    start: { x: startX, z: Math.sqrt(startDistance ** 2 - startX ** 2) },
    mouth: { x, z: entranceZ + mouthClearing },
    corridorEntrance: { x, z: entranceZ },
    arena: { position: { x, z: arenaZ }, radius: arenaRadius },
    arenaEntrance: { x, z: entranceZ - corridorLength },
    exit: { x, z: arenaZ - arenaRadius + entranceInset },
  }
}

export const roomInCorridor = ({ corridorEntrance, arena }: MapFrame, x: number, z: number) =>
  Math.min(corridorWidth / 2 - Math.abs(x - corridorEntrance.x), corridorEntrance.z + mouthClearing - z, z - arena.position.z)

export const roomInArena = ({ arena }: MapFrame, x: number, z: number) => arena.radius - Math.hypot(x - arena.position.x, z - arena.position.z)

export const roomInsideEdge = (noise: Noise, x: number, z: number) => averageEdge + noise(x / 30, z / 30) * wobble - Math.hypot(x, z)
