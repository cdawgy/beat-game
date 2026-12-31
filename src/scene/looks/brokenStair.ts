import { DodecahedronGeometry } from 'three'
import { brokenStair } from '../creatures/models/brokenStair'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { brokenColumn, driftingStep, emberBrazier, fallenKeystone, hangingRoots, loosePebbles, oldSteps, rockUnderside, stairFlight, stepRubble, stoneLantern, wornFlag } from '../world/props/brokenStairProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const topOfTheStair: Dressing = (map, materials) => {
  const ring = createRing(map)
  const braziers = ring({ reach: 0.6, count: 12, southSize: 0.6 })
  const { x, z } = map.arena.position
  return {
    pieces: [
      scatterProp(emberBrazier(), materials, braziers),
      scatterProp(brokenColumn(), materials, ring({ reach: 1, count: 24, from: 0.11, size: 1.3, southSize: 0.45 })),
      scatterProp(rockUnderside(), materials, ring({ reach: 0.4, count: 40, size: 2, wobble: 1, facesIn: false, southSize: 0.7 })),
      scatterProp(driftingStep(), materials, ring({ reach: 6, count: 30, from: 0.05, y: -3, size: 1.5, wobble: 5, facesIn: false, southSize: 0.8 })),
      scatterProp(stairFlight(), materials, [{ x, z: z - map.arena.radius - 3, size: 1.2 }]),
    ],
    glows: glowsAt(inward(map, braziers, 2), 4.5, '#ff7a14'),
  }
}

export const brokenStairLook: Look = {
  theme: {
    surface: 'basalt',
    tiles: { path: '#46362f', patch: '#574438', accent: '#ff7414', hill: '#70584a', rock: '#2a1c1e', crest: '#58443c', shore: '#7c5440', bed: '#3a1c10', arena: '#3a2a2a', arenaPatch: '#503832' },
    water: { style: 'lava', deep: '#1c0806', deepGlint: '#a8400c', shallow: '#241012', foam: '#c86018', splash: '#ffa040' },
    large: [oldSteps, brokenColumn, fallenKeystone],
    small: [stepRubble],
    scenery: [
      scatter(loosePebbles, 'open', 0.04, [0.7, 1.2]),
      scatter(wornFlag, 'open', 0.014, [0.8, 1.2]),
      scatter(hangingRoots, 'shore', 0.2, [1.2, 1.6]),
      scatter(rockUnderside, 'shore', 0.14, [1.2, 1.7]),
      scatter(driftingStep, 'shore', 0.012, [0.7, 1]),
    ],
    backdrop: { kind: 'lava', level: -16, deep: '#120406', bright: '#8c3408' },
    motes: { hex: '#ff8a28', size: 0.26, rise: 1.4, drift: 1.1, ceiling: 10, count: 280 },
    stone: { body: '#6e5a52', trim: '#c8763a' },
  },
  atmosphere: {
    road: atmosphere('#140a10', 44, 100, '#d8bcb0', '#8a3a10', 1.6, '#ffc69a', 2.2),
    arena: atmosphere('#1a0a0a', 44, 100, '#d8b8ac', '#a04810', 1.7, '#ffc090', 2.2),
  },
  arena: { dress: topOfTheStair, groundBeyondEdge: 0.5 },
  creatures: brokenStair,
  falling: 'steps',
  breakable: { model: stoneLantern, shard: () => new DodecahedronGeometry(0.34), shardColours: ['#a2968c', '#8c8078', '#b8aca0', '#ffb03a'], light: '#ffb03a' },
}
