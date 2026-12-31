import { TetrahedronGeometry } from 'three'
import { ashFlats } from '../creatures/models/ashFlats'
import { createRing, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { boneScatter, buriedJar, deadThorn, duneButte, dustHummock, fallenStar, potShards, seedJar, skyStars, slabStack, starStake } from '../world/props/ashProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const boneRing: Dressing = (map, materials) => {
  const ring = createRing(map)
  return {
    pieces: [
      scatterProp(buriedJar(), materials, ring({ reach: 2.4, count: 18, southSize: 0.35 })),
      scatterProp(duneButte(), materials, ring({ reach: 7, count: 22, from: 0.15, size: 1.3, wobble: 2, southSize: 0.3, facesIn: false })),
      scatterProp(starStake(), materials, [...ring({ reach: 0.6, count: 14, from: 0.2 }), ...mouthOf(map, 6, 1.3)]),
      scatterProp(skyStars(), materials, ring({ reach: 4.5, count: 16, from: 0.4, wobble: 3, facesIn: false })),
      scatterProp(boneScatter(), materials, ring({ reach: 1.2, count: 24, from: 0.1, wobble: 1.5, facesIn: false })),
    ],
    glows: [],
  }
}

export const ashFlatsLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#5a5668', patch: '#656173', accent: '#77717e', hill: '#716c80', rock: '#2f2b3c', crest: '#86828f', shore: '#625e6e', bed: '#4e5668', arena: '#504d5d', arenaPatch: '#5a5668' },
    water: { style: 'clear', deep: '#14142a', deepGlint: '#ffcf7a', shallow: '#46506a', foam: '#c8c4d8', splash: '#d8d4e4' },
    large: [buriedJar, dustHummock],
    small: [potShards, starStake],
    scenery: [
      scatter(deadThorn, 'open', 0.01, [0.6, 1]),
      scatter(boneScatter, 'open', 0.008, [0.7, 1.1]),
      scatter(fallenStar, 'open', 0.018, [0.7, 1.3]),
      scatter(potShards, 'shore', 0.04, [0.6, 0.9]),
      scatter(slabStack, 'wall', 0.2, [0.8, 1.2]),
      scatter(duneButte, 'crag', 0.3, [0.9, 1.35]),
      scatter(slabStack, 'crag', 0.14, [1, 1.4]),
      scatter(buriedJar, 'crag', 0.04, [0.8, 1.2]),
      scatter(skyStars, 'crag', 0.06, [0.9, 1.3]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#14121c', bright: '#423f50' },
    motes: { hex: '#ffcf7a', size: 0.32, rise: -0.3, drift: 0.6, ceiling: 7, count: 280 },
    stone: { body: '#595563', trim: '#ffcf7a' },
  },
  atmosphere: {
    road: atmosphere('#2a2740', 40, 95, '#d8d0f0', '#4a4458', 1.9, '#ffe2b0', 2.2),
    arena: atmosphere('#1e1b30', 40, 100, '#d8d0f0', '#4a4458', 1.9, '#ffe2b0', 2.2),
  },
  arena: { dress: boneRing, groundBeyondEdge: 8 },
  creatures: ashFlats,
  breakable: { model: seedJar, shard: () => new TetrahedronGeometry(0.55).scale(1, 0.4, 1), shardColours: ['#a8745a', '#74503f', '#c8ac88', '#ffcf7a'], light: '#ffcf7a' },
}
