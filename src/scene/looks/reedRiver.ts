import { TetrahedronGeometry } from 'three'
import { reedRiver } from '../creatures/models/reedRiver'
import { createRing, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { heronRoost, mooringPost, netFrame, paddle, reedBasket, reedClump, reedStack, riverBluff, tiedBoat } from '../world/props/reedProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const landing: Dressing = (map, materials) => {
  const ring = createRing(map)
  return {
    pieces: [
      scatterProp(tiedBoat(), materials, ring({ reach: 2.8, count: 14, southSize: 0.35, facesIn: false })),
      scatterProp(reedStack(), materials, ring({ reach: 6, count: 20, from: 0.15, size: 1.2, wobble: 2, southSize: 0.3 })),
      scatterProp(reedClump(), materials, ring({ reach: 1, count: 60, from: 0.05, size: 1.2, wobble: 2.5, facesIn: false })),
      scatterProp(mooringPost(), materials, [...ring({ reach: 0.5, count: 12, from: 0.25 }), ...mouthOf(map, 6, 1.3)]),
      scatterProp(heronRoost(), materials, ring({ reach: 8.5, count: 12, from: 0.4, size: 1.3, southSize: 0.3 })),
    ],
    glows: [],
  }
}

export const reedRiverLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#5b6068', patch: '#666b73', accent: '#75767a', hill: '#737a7c', rock: '#2b3440', crest: '#838a8d', shore: '#6c6a68', bed: '#8a7444', arena: '#4f545b', arenaPatch: '#5b6068' },
    water: { style: 'clear', deep: '#241c08', deepGlint: '#ffe07a', shallow: '#806828', foam: '#f8e0a0', splash: '#ffeeb8' },
    large: [tiedBoat, reedStack],
    small: [mooringPost, netFrame],
    scenery: [
      scatter(paddle, 'open', 0.006, [0.8, 1.1]),
      scatter(reedClump, 'open', 0.008, [0.5, 0.8]),
      scatter(reedClump, 'shore', 0.22, [0.9, 1.4]),
      scatter(mooringPost, 'shore', 0.02, [0.7, 0.9]),
      scatter(riverBluff, 'wall', 0.2, [0.8, 1.1]),
      scatter(riverBluff, 'crag', 0.24, [1, 1.4]),
      scatter(reedStack, 'crag', 0.08, [0.9, 1.3]),
      scatter(heronRoost, 'crag', 0.05, [1, 1.3]),
      scatter(reedClump, 'crag', 0.2, [1, 1.5]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#101418', bright: '#3c444c' },
    motes: { hex: '#ffe07a', size: 0.26, rise: 0.15, drift: 1, ceiling: 4, count: 200 },
    stone: { body: '#59606a', trim: '#ffe07a' },
  },
  atmosphere: {
    road: atmosphere('#202834', 40, 95, '#c8d8ec', '#414a54', 1.9, '#ffeab0', 2.1),
    arena: atmosphere('#18202c', 40, 100, '#c8d8ec', '#414a54', 1.9, '#ffeab0', 2.1),
  },
  arena: { dress: landing, groundBeyondEdge: 8 },
  creatures: reedRiver,
  breakable: { model: reedBasket, shard: () => new TetrahedronGeometry(0.55).scale(1, 0.35, 0.7), shardColours: ['#a8905c', '#705c40', '#d8bc7c', '#ffe07a'], light: '#ffe07a' },
}
