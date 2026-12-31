import { TetrahedronGeometry } from 'three'
import { hollowTree } from '../creatures/models/hollowTree'
import { createRing, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { barkChips, barkWall, charStake, emberCrack, greatRoot, hollowStump, rootCoil, rootKnot, seedPod } from '../world/props/hollowProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const heartwood: Dressing = (map, materials) => {
  const ring = createRing(map)
  const roots = greatRoot()
  return {
    pieces: [
      scatterProp(barkWall(), materials, ring({ reach: 1.8, count: 30, southSize: 0.4 })),
      scatterProp(roots, materials, ring({ reach: 5, count: 20, from: 0.1, size: 1.3, southSize: 0.3 })),
      scatterProp(roots, materials, ring({ reach: 11, count: 22, from: 0.25, size: 2, wobble: 3, southSize: 0.3, facesIn: false })),
      scatterProp(charStake(), materials, [...ring({ reach: 0.4, count: 14, from: 0.2 }), ...mouthOf(map, 6, 1.3)]),
      scatterProp(rootCoil(), materials, ring({ reach: 0.9, count: 14, from: 0.02 })),
    ],
    glows: [],
  }
}

export const hollowTreeLook: Look = {
  theme: {
    surface: 'basalt',
    tiles: { path: '#3f3a4c', patch: '#494355', accent: '#8a5434', hill: '#564f66', rock: '#1d1928', crest: '#706882', shore: '#48425a', bed: '#3a4658', arena: '#373243', arenaPatch: '#3f3a4c' },
    water: { style: 'clear', deep: '#0a0814', deepGlint: '#ff9a3c', shallow: '#2e2c48', foam: '#c8c0e0', splash: '#dcd4f0' },
    large: [rootKnot, hollowStump],
    small: [rootCoil, charStake],
    scenery: [
      scatter(barkChips, 'open', 0.03, [0.7, 1.2]),
      scatter(emberCrack, 'open', 0.012, [0.7, 1.2]),
      scatter(charStake, 'shore', 0.03, [0.6, 0.9]),
      { ...scatter(barkWall, 'wall', 0.45, [0.95, 1.2]), isAligned: true },
      scatter(greatRoot, 'crag', 0.22, [0.9, 1.5]),
      scatter(hollowStump, 'crag', 0.08, [0.9, 1.3]),
      scatter(charStake, 'crag', 0.14, [1.2, 1.9]),
      scatter(rootKnot, 'crag', 0.14, [1, 1.4]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#0c0a12', bright: '#3a2430' },
    motes: { hex: '#ff9a3c', size: 0.24, rise: 0.6, drift: 0.7, ceiling: 7, count: 240 },
    stone: { body: '#4c4460', trim: '#ff9a3c' },
  },
  atmosphere: {
    road: atmosphere('#1c1526', 40, 95, '#d4ccf4', '#3c3048', 2.1, '#ffd0a8', 2.3),
    arena: atmosphere('#140f1e', 40, 100, '#d4ccf4', '#3c3048', 2.1, '#ffd0a8', 2.3),
  },
  arena: { dress: heartwood, groundBeyondEdge: 9 },
  creatures: hollowTree,
  breakable: { model: seedPod, shard: () => new TetrahedronGeometry(0.55).scale(0.8, 0.4, 1.1), shardColours: ['#8a6a50', '#74646c', '#a8ffb8', '#ff9a3c'], light: '#a8ffb8' },
}
