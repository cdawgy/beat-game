import { TetrahedronGeometry } from 'three'
import { cobbleMarket } from '../creatures/models/cobbleMarket'
import { createRing, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { bellGable, cobbles, fruitCrates, fruitPile, fruitStall, houseFront, paintedHouse, roofTops, streetLamp } from '../world/props/marketProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const tollSquare: Dressing = (map, materials) => {
  const ring = createRing(map)
  return {
    pieces: [
      scatterProp(houseFront(), materials, ring({ reach: 1.8, count: 28, southSize: 0.4 })),
      scatterProp(paintedHouse(), materials, ring({ reach: 4.8, count: 16, from: 0.15, southSize: 0.3 })),
      scatterProp(bellGable(), materials, ring({ reach: 8.5, count: 12, from: 0.4, size: 1.3, southSize: 0.25 })),
      scatterProp(streetLamp(), materials, [...ring({ reach: 0.4, count: 14, from: 0.2 }), ...mouthOf(map, 6, 1.4)]),
    ],
    glows: [],
  }
}

export const cobbleMarketLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#4f4258', patch: '#584b62', accent: '#7b5558', hill: '#6e5b74', rock: '#2b2438', crest: '#877a8e', shore: '#584b60', bed: '#4a5c7c', arena: '#43384b', arenaPatch: '#4f4258' },
    water: { style: 'clear', deep: '#100c24', deepGlint: '#6fd8ff', shallow: '#3c5c8c', foam: '#d8f4ff', splash: '#b8e8ff' },
    large: [paintedHouse, fruitStall],
    small: [fruitPile, streetLamp],
    scenery: [
      scatter(cobbles, 'open', 0.02, [0.7, 1.2]),
      scatter(streetLamp, 'shore', 0.02, [0.7, 0.9]),
      { ...scatter(houseFront, 'wall', 0.55, [0.95, 1.15]), isAligned: true },
      scatter(roofTops, 'crag', 0.3, [0.9, 1.3]),
      scatter(paintedHouse, 'crag', 0.1, [0.8, 1.1]),
      scatter(bellGable, 'crag', 0.04, [0.9, 1.2]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#18141f', bright: '#4d4051' },
    motes: { hex: '#ff8f5a', size: 0.24, rise: 0.35, drift: 0.8, ceiling: 7, count: 180 },
    stone: { body: '#555060', trim: '#ff8f5a' },
  },
  atmosphere: {
    road: atmosphere('#2c2438', 40, 95, '#ffd8c8', '#5a4a60', 1.8, '#e8f8ff', 2.2),
    arena: atmosphere('#221c2e', 40, 100, '#ffd8c8', '#5a4a60', 1.8, '#e8f8ff', 2.2),
  },
  arena: { dress: tollSquare, groundBeyondEdge: 0.5 },
  creatures: cobbleMarket,
  breakable: { model: fruitCrates, shard: () => new TetrahedronGeometry(0.55).scale(1, 0.3, 0.8), shardColours: ['#c89058', '#ff8f5a', '#ffd040', '#b8e858'], light: '#ff8f5a' },
}
