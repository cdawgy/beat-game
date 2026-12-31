import { TetrahedronGeometry } from 'three'
import { fernTerraces } from '../creatures/models/fernTerraces'
import { createRing, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { jaggedPeak } from '../world/peaks'
import { caneClump, clayChimney, cragGoat, fernTuft, giantFern, mossStone, smokePot, terraceSteps } from '../world/props/fernProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const highTerrace: Dressing = (map, materials) => {
  const ring = createRing(map)
  const chimneys = ring({ reach: 1.4, count: 10, southSize: 0.45 })
  return {
    pieces: [
      scatterProp(clayChimney(), materials, chimneys),
      scatterProp(terraceSteps(), materials, ring({ reach: 2.8, count: 22, facesIn: true, southSize: 0.45 })),
      scatterProp(giantFern(), materials, ring({ reach: 5.5, count: 26, wobble: 2, facesIn: false })),
      scatterProp(caneClump(), materials, [...ring({ reach: 0.6, count: 30, from: 0.1 }), ...mouthOf(map, 6, 1.4)]),
    ],
    glows: [],
  }
}

export const fernTerracesLook: Look = {
  theme: {
    surface: 'grass',
    tiles: { path: '#1f3d2c', patch: '#2a4d32', accent: '#35583a', hill: '#3d6b3e', rock: '#2b2a1e', crest: '#648965', shore: '#344a2e', bed: '#376e48', arena: '#243426', arenaPatch: '#1f3d2c' },
    water: { style: 'clear', deep: '#04201c', deepGlint: '#6fe0b0', shallow: '#2f8a72', foam: '#d8fff0', splash: '#b0f0d8' },
    large: [giantFern, terraceSteps],
    small: [mossStone, clayChimney],
    scenery: [
      scatter(fernTuft, 'open', 0.025, [0.5, 0.9]),
      scatter(caneClump, 'shore', 0.08, [0.7, 1.1]),
      scatter(terraceSteps, 'wall', 0.22, [0.8, 1.1]),
      scatter(giantFern, 'wall', 0.16, [0.8, 1.2]),
      scatter(terraceSteps, 'crag', 0.16, [0.9, 1.3]),
      scatter(giantFern, 'crag', 0.12, [0.9, 1.4]),
      scatter(clayChimney, 'crag', 0.03, [0.8, 1.2]),
      scatter(cragGoat, 'crag', 0.025, [0.9, 1.1]),
      scatter(() => jaggedPeak('#3d5a38', '#2b3a26', '#86b070'), 'crag', 0.16, [0.7, 1.1]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#0f1c14', bright: '#365131' },
    motes: { hex: '#ffd24a', size: 0.3, rise: 0.5, drift: 0.9, ceiling: 6, count: 150 },
    stone: { body: '#5a5a42', trim: '#6fe08a' },
  },
  atmosphere: {
    road: atmosphere('#14261c', 40, 90, '#d4f4d0', '#2b2a1e', 1.5, '#ffe8a4', 1.9),
    arena: atmosphere('#1a2416', 40, 95, '#d0ecc0', '#2b2a1e', 1.5, '#ffdc90', 2),
  },
  arena: { dress: highTerrace, groundBeyondEdge: 0.5 },
  creatures: fernTerraces,
  breakable: { model: smokePot, shard: () => new TetrahedronGeometry(0.66).scale(1, 1, 0.35), shardColours: ['#2f78a8', '#58a8c8', '#ffd24a', '#8a4a2c'], light: '#ffd24a' },
}
