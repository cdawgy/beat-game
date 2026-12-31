import { TetrahedronGeometry } from 'three'
import { stackedHouses } from '../creatures/models/stackedHouses'
import { createRing, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { boxHouses, cablePole, hillHouse, hornPole, looseCables, paintedPot, stairBlock, stairWall, washTub } from '../world/props/hillsideProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const rooftopYard: Dressing = (map, materials) => {
  const ring = createRing(map)
  return {
    pieces: [
      scatterProp(stairWall(), materials, ring({ reach: 1.8, count: 28, southSize: 0.4 })),
      scatterProp(boxHouses(), materials, ring({ reach: 5, count: 16, from: 0.15, southSize: 0.3 })),
      scatterProp(hillHouse(), materials, ring({ reach: 9, count: 18, from: 0.4, size: 1.7, southSize: 0.25 })),
      scatterProp(cablePole(), materials, [...ring({ reach: 0.4, count: 12, from: 0.2 }), ...mouthOf(map, 6, 1.3)]),
    ],
    glows: [],
  }
}

export const stackedHousesLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#443a66', patch: '#4d436e', accent: '#646b5f', hill: '#61548c', rock: '#231d3c', crest: '#7c709c', shore: '#4d446e', bed: '#5c4a80', arena: '#3a3157', arenaPatch: '#443a66' },
    water: { style: 'clear', deep: '#0c0a1c', deepGlint: '#c6ff4a', shallow: '#3a4488', foam: '#e8ffd0', splash: '#d8f8b0' },
    large: [boxHouses, stairBlock],
    small: [cablePole, washTub],
    scenery: [
      scatter(looseCables, 'open', 0.02, [0.8, 1.2]),
      scatter(cablePole, 'shore', 0.02, [0.7, 0.9]),
      { ...scatter(stairWall, 'wall', 0.55, [0.95, 1.15]), isAligned: true },
      scatter(hillHouse, 'crag', 0.32, [0.9, 1.4]),
      scatter(boxHouses, 'crag', 0.12, [0.8, 1.2]),
      scatter(hornPole, 'crag', 0.05, [0.9, 1.3]),
      scatter(cablePole, 'crag', 0.06, [1, 1.3]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#131021', bright: '#443b62' },
    motes: { hex: '#c6ff4a', size: 0.22, rise: 0.4, drift: 0.8, ceiling: 7, count: 180 },
    stone: { body: '#4f4a63', trim: '#c6ff4a' },
  },
  atmosphere: {
    road: atmosphere('#282042', 40, 95, '#e4ffc0', '#52487a', 1.8, '#ffd7f3', 2.2),
    arena: atmosphere('#1e1834', 40, 100, '#e4ffc0', '#52487a', 1.8, '#ffd7f3', 2.2),
  },
  arena: { dress: rooftopYard, groundBeyondEdge: 0.5 },
  creatures: stackedHouses,
  breakable: { model: paintedPot, shard: () => new TetrahedronGeometry(0.55).scale(0.9, 0.5, 1), shardColours: ['#e07848', '#c6ff4a', '#ff7ad8', '#f0e0c0'], light: '#c6ff4a' },
}
