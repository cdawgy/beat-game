import { TetrahedronGeometry } from 'three'
import { hollowWood } from '../creatures/models/hollowWood'
import { createRing, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { ball, buildProp, cone, gem, glow, tube } from '../world/parts'
import { jaggedPeak } from '../world/peaks'
import { bareTree, deadBramble, emptyNest, hollowStump, mossedStone, shepherdPost } from '../world/props/hollowWoodProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const emptyFold: Dressing = (map, materials) => {
  const ring = createRing(map)
  return {
    pieces: [
      scatterProp(shepherdPost(), materials, ring({ reach: 1, count: 14, size: 1.3, southSize: 0.45 })),
      scatterProp(emptyNest(), materials, ring({ reach: 1.6, count: 14, from: 0.22, size: 1.2 })),
      scatterProp(bareTree(), materials, ring({ reach: 7, count: 30, size: 1.4, wobble: 4, facesIn: false })),
    ],
    glows: [],
  }
}

const eggUrn = () =>
  buildProp([
    tube('#7a6450', 0.62, 0.4, 0.34, [0, 0.17, 0], undefined, 8),
    tube('#a89070', 0.72, 0.6, 0.18, [0, 0.4, 0], undefined, 8),
    ...[[-0.24, 0.05, 0.16], [0.24, 0.1, -0.2], [0.02, -0.22, 0.05]].map(([x, z, lean]) => ball('#d8d0f4', [0.24, 0.36, 0.24], [x, 0.74 + lean * 0.3, z])),
    glow(gem('#9a78d8', [0.14, 0.24, 0.14], [0.02, 1.22, -0.04])),
    cone('#6a6490', 0.08, 0.8, [0.55, 0.7, 0.2], [0, 0, -0.7], 4),
  ])

export const hollowWoodLook: Look = {
  theme: {
    surface: 'grass',
    tiles: { path: '#2d274e', patch: '#393063', accent: '#514281', hill: '#483f78', rock: '#1e1833', crest: '#3f3669', shore: '#3f3f7b', bed: '#3c428a', arena: '#362d5d', arenaPatch: '#453972' },
    water: { style: 'clear', deep: '#0a0824', deepGlint: '#7a68c8', shallow: '#3c3a80', foam: '#c8c0f8', splash: '#b0a8f0' },
    large: [bareTree, hollowStump, shepherdPost],
    small: [mossedStone],
    scenery: [
      scatter(deadBramble, 'open', 0.012, [0.6, 1]),
      scatter(mossedStone, 'open', 0.006, [0.6, 1.1]),
      scatter(deadBramble, 'shore', 0.08, [0.8, 1.2]),
      scatter(deadBramble, 'wall', 0.2, [0.9, 1.4]),
      scatter(bareTree, 'wall', 0.14, [0.8, 1.1]),
      scatter(bareTree, 'crag', 0.45, [0.9, 1.5]),
      scatter(emptyNest, 'crag', 0.04, [1, 1.4]),
      scatter(() => jaggedPeak('#2a2444', '#1a1630', '#6a5ca0'), 'crag', 0.12, [0.8, 1.1]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#08061a', bright: '#181436' },
    motes: { hex: '#3a2c6a', size: 0.3, rise: 0.15, drift: 0.9, ceiling: 4, count: 50 },
    stone: { body: '#4c4870', trim: '#8a6ad8' },
  },
  atmosphere: {
    road: atmosphere('#0e0a22', 32, 70, '#9a8cf0', '#1a1436', 1.5, '#c8b8ff', 1.7),
    arena: atmosphere('#130c2a', 36, 82, '#a890f0', '#221a3e', 1.6, '#d8c8ff', 1.9),
  },
  arena: { dress: emptyFold, groundBeyondEdge: 0.5 },
  creatures: hollowWood,
  breakable: { model: eggUrn, shard: () => new TetrahedronGeometry(0.4).scale(1, 1, 0.4), shardColours: ['#d8d0f4', '#b8a8e8', '#a89070', '#7a6450'], light: '#c0a8ff' },
}
