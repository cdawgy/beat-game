import { OctahedronGeometry } from 'three'
import { lamplitParade } from '../creatures/models/lamplitParade'
import { createRing, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { balconyHouse, beadBox, beadTree, droppedBeads, gasLamp, paradeFloat, parasolStand, shopRow, slateRoof } from '../world/props/paradeProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const paradeSquare: Dressing = (map, materials) => {
  const ring = createRing(map)
  return {
    pieces: [
      scatterProp(shopRow(), materials, ring({ reach: 2, count: 30, southSize: 0.4 })),
      scatterProp(balconyHouse(), materials, ring({ reach: 5.4, count: 18, from: 0.1, southSize: 0.3 })),
      scatterProp(gasLamp(), materials, [...ring({ reach: 0.4, count: 14, from: 0.2 }), ...mouthOf(map, 6, 1.4)]),
      scatterProp(parasolStand(), materials, ring({ reach: 0.5, count: 9, from: 0.45, southSize: 0.6 })),
    ],
    glows: [],
  }
}

export const lamplitParadeLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#3a3450', patch: '#453e5e', accent: '#4b5a6c', hill: '#54496e', rock: '#241f38', crest: '#766d8b', shore: '#3c3453', bed: '#3f6872', arena: '#332e4a', arenaPatch: '#3a3450' },
    water: { style: 'clear', deep: '#0c1030', deepGlint: '#ffc45c', shallow: '#3a7a8a', foam: '#dcfff4', splash: '#b8f4e4' },
    large: [balconyHouse, paradeFloat],
    small: [gasLamp, parasolStand],
    scenery: [
      scatter(droppedBeads, 'open', 0.014, [0.8, 1.2]),
      scatter(gasLamp, 'shore', 0.025, [0.8, 1]),
      { ...scatter(shopRow, 'wall', 0.5, [0.95, 1.15]), isAligned: true },
      scatter(slateRoof, 'crag', 0.3, [0.9, 1.25]),
      scatter(balconyHouse, 'crag', 0.07, [0.8, 1.1]),
      scatter(beadTree, 'crag', 0.09, [0.9, 1.25]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#191627', bright: '#4a3d68' },
    motes: { hex: '#ffc45c', size: 0.3, rise: -0.5, drift: 1.2, ceiling: 8, count: 220 },
    stone: { body: '#5a4e76', trim: '#7fe3c0' },
  },
  atmosphere: {
    road: atmosphere('#3e3656', 40, 95, '#c4d8ff', '#54496e', 1.8, '#ffe2ae', 2.2),
    arena: atmosphere('#2b2540', 40, 100, '#c4d8ff', '#54496e', 1.8, '#ffe2ae', 2.2),
  },
  arena: { dress: paradeSquare, groundBeyondEdge: 0.5 },
  creatures: lamplitParade,
  breakable: { model: beadBox, shard: () => new OctahedronGeometry(0.34), shardColours: ['#f08ac8', '#ffc45c', '#7fe3c0', '#3a6a78'], light: '#ffc45c' },
}
