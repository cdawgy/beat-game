import { BoxGeometry } from 'three'
import type { RealmMap } from '../../world/realmMap'
import { chequeredGate } from '../creatures/models/chequeredGate'
import { createRing, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { jaggedPeak } from '../world/peaks'
import { auditSquare, brassScales, coinStacks, floorSquares, gateFence, gatePillar, giantLedgers, inkPot, ledgerStack } from '../world/props/gateProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const auditSide = 9

const auditFloor = ({ arena: { position, radius } }: RealmMap) => {
  const reach = Math.ceil(radius / auditSide) + 1
  const cells = Array.from({ length: (reach * 2) ** 2 }, (_, index) => ({ column: Math.floor(position.x / auditSide) - reach + (index % (reach * 2)), row: Math.floor(position.z / auditSide) - reach + Math.floor(index / (reach * 2)) }))
  return cells
    .filter(({ column, row }) => (column + row) & 1)
    .map(({ column, row }) => ({ x: (column + 0.5) * auditSide, z: (row + 0.5) * auditSide }))
    .filter(({ x, z }) => Math.hypot(x - position.x, z - position.z) < radius - auditSide * 0.35)
}

const borderHall: Dressing = (map, materials) => {
  const ring = createRing(map)
  const pillars = ring({ reach: 2, count: 12, southSize: 0.35 })
  return {
    pieces: [
      scatterProp(auditSquare(auditSide)(), materials, auditFloor(map)),
      scatterProp(gatePillar(), materials, [...pillars, ...mouthOf(map, 6, 1.2)]),
      scatterProp(gateFence(), materials, ring({ reach: 0.9, count: 38, from: 0.05, southSize: 0.45 })),
      scatterProp(giantLedgers(), materials, ring({ reach: 5.5, count: 20, wobble: 2, facesIn: false, size: 1.6 })),
      scatterProp(brassScales(), materials, ring({ reach: 3.6, count: 6, from: 0.5, size: 1.4 })),
    ],
    glows: [],
  }
}

export const chequeredGateLook: Look = {
  theme: {
    surface: 'grass',
    tiles: { path: '#8a867c', patch: '#6a6866', accent: '#8a867c', hill: '#7a7672', rock: '#191820', crest: '#8a867c', shore: '#696560', bed: '#3a3844', arena: '#8a867c', arenaPatch: '#7a7672' },
    water: { style: 'clear', deep: '#07060c', deepGlint: '#9a90d0', shallow: '#3a3450', foam: '#9a94c0', splash: '#d0c8ff' },
    large: [giantLedgers, brassScales],
    small: [inkPot, coinStacks],
    scenery: [
      scatter(floorSquares, 'open', 0.035, [0.9, 1.1]),
      scatter(inkPot, 'shore', 0.03, [0.6, 0.9]),
      { ...scatter(gateFence, 'wall', 0.4, [0.9, 1.1]), isAligned: true },
      scatter(giantLedgers, 'crag', 0.13, [1, 1.7]),
      scatter(brassScales, 'crag', 0.04, [1, 1.4]),
      scatter(gatePillar, 'crag', 0.05, [0.9, 1.3]),
      scatter(() => jaggedPeak('#2c2b36', '#191820', '#d8d2c4'), 'crag', 0.2, [0.6, 1]),
    ],
    backdrop: { kind: 'clouds', level: -9, deep: '#121116', bright: '#5a5668' },
    motes: { hex: '#ffc93c', size: 0.26, rise: -0.5, drift: 1.2, ceiling: 10, count: 200 },
    stone: { body: '#56525e', trim: '#b4aed0' },
  },
  atmosphere: {
    road: atmosphere('#1c1a26', 40, 100, '#e8e4ff', '#4a4652', 1.4, '#ffecc0', 1.6),
    arena: atmosphere('#16141e', 40, 105, '#e0dcff', '#4a4652', 1.4, '#ffe4a8', 1.6),
  },
  arena: { dress: borderHall, groundBeyondEdge: 0.5 },
  creatures: chequeredGate,
  breakable: { model: ledgerStack, shard: () => new BoxGeometry(0.5, 0.08, 0.66), shardColours: ['#e8dcb4', '#c08038', '#20a0b0', '#ffc93c'], light: '#ffc93c' },
}
