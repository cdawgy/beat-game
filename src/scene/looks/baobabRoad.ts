import { TetrahedronGeometry } from 'three'
import { baobabRoad } from '../creatures/models/baobabRoad'
import { createRing, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { baobabFar, baobabHouse, dryBrush, dryGourd, fireflyPost, milestone, paintedRock, redEarthRise, roadDrum } from '../world/props/baobabProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const village: Dressing = (map, materials) => {
  const ring = createRing(map)
  return {
    pieces: [
      scatterProp(baobabHouse(), materials, ring({ reach: 3, count: 17, southSize: 0.35 })),
      scatterProp(baobabFar(), materials, ring({ reach: 8, count: 22, from: 0.15, size: 1.4, wobble: 2.5, southSize: 0.3, facesIn: false })),
      scatterProp(roadDrum(), materials, ring({ reach: 0.7, count: 12, from: 0.3 })),
      scatterProp(fireflyPost(), materials, [...ring({ reach: 0.6, count: 12, from: 0.04 }), ...mouthOf(map, 6, 1.3)]),
      scatterProp(milestone(), materials, ring({ reach: 1.4, count: 18, from: 0.17 })),
    ],
    glows: [],
  }
}

export const baobabRoadLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#665a58', patch: '#726562', accent: '#85726a', hill: '#7d6c62', rock: '#3a2c30', crest: '#8f8076', shore: '#6e605c', bed: '#5a5c60', arena: '#584d4c', arenaPatch: '#665a58' },
    water: { style: 'clear', deep: '#181420', deepGlint: '#ffa94d', shallow: '#4c4a5a', foam: '#d8ccc0', splash: '#e8e0d0' },
    large: [baobabHouse, paintedRock],
    small: [milestone, roadDrum],
    scenery: [
      scatter(dryBrush, 'open', 0.03, [0.6, 1.1]),
      scatter(dryGourd, 'open', 0.004, [0.5, 0.6]),
      scatter(fireflyPost, 'shore', 0.04, [0.8, 1.1]),
      scatter(milestone, 'wall', 0.1, [0.8, 1.1]),
      scatter(redEarthRise, 'wall', 0.14, [0.8, 1.2]),
      scatter(redEarthRise, 'crag', 0.2, [1, 1.4]),
      scatter(baobabFar, 'crag', 0.2, [0.9, 1.4]),
      scatter(paintedRock, 'crag', 0.07, [0.9, 1.2]),
      scatter(fireflyPost, 'crag', 0.03, [1, 1.3]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#1a1416', bright: '#4a3e3c' },
    motes: { hex: '#d8ff7a', size: 0.3, rise: 0.15, drift: 1, ceiling: 4, count: 220 },
    stone: { body: '#6c5a58', trim: '#ffa94d' },
  },
  atmosphere: {
    road: atmosphere('#2c2230', 40, 95, '#e0d0e0', '#4c3e40', 1.9, '#ffdcb4', 2.2),
    arena: atmosphere('#201826', 40, 100, '#e0d0e0', '#4c3e40', 1.9, '#ffdcb4', 2.2),
  },
  arena: { dress: village, groundBeyondEdge: 9 },
  creatures: baobabRoad,
  breakable: { model: dryGourd, shard: () => new TetrahedronGeometry(0.55).scale(1, 0.4, 1), shardColours: ['#c89058', '#c8bca4', '#3a2c30', '#ffa94d'], light: '#ffa94d' },
}
