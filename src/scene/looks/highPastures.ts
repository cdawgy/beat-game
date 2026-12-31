import { TetrahedronGeometry } from 'three'
import { highPastures } from '../creatures/models/highPastures'
import { createRing, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { dryWall, flagCairn, flagPosts, peakRock, terraceStep, thinCloud, trough, tussock, wovenBasket } from '../world/props/pastureProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const condorLedge: Dressing = (map, materials) => {
  const ring = createRing(map)
  return {
    pieces: [
      scatterProp(dryWall(), materials, ring({ reach: 1.6, count: 30, southSize: 0.4 })),
      scatterProp(flagCairn(), materials, ring({ reach: 3.8, count: 12, from: 0.15, southSize: 0.3 })),
      scatterProp(peakRock(), materials, ring({ reach: 7.5, count: 20, from: 0.3, size: 1.7, wobble: 2, southSize: 0.25, facesIn: false })),
      scatterProp(flagPosts(), materials, [...ring({ reach: 0.4, count: 14, from: 0.2 }), ...mouthOf(map, 6, 1.4)]),
    ],
    glows: [],
  }
}

export const highPasturesLook: Look = {
  theme: {
    surface: 'grass',
    tiles: { path: '#33502f', patch: '#3a5834', accent: '#666a36', hill: '#5a7a3e', rock: '#3a3548', crest: '#74905a', shore: '#3d5939', bed: '#3f6a62', arena: '#2b4428', arenaPatch: '#33502f' },
    water: { style: 'clear', deep: '#0c2030', deepGlint: '#7df0d0', shallow: '#2e7078', foam: '#d8fff0', splash: '#c0f8e8' },
    large: [terraceStep, flagCairn],
    small: [flagPosts, trough],
    scenery: [
      scatter(tussock, 'open', 0.03, [0.7, 1.2]),
      scatter(flagPosts, 'shore', 0.02, [0.7, 0.9]),
      { ...scatter(dryWall, 'wall', 0.45, [0.95, 1.15]), isAligned: true },
      scatter(peakRock, 'crag', 0.22, [0.9, 1.5]),
      scatter(terraceStep, 'crag', 0.1, [0.9, 1.2]),
      scatter(thinCloud, 'crag', 0.07, [0.9, 1.4]),
      scatter(flagCairn, 'crag', 0.04, [0.8, 1.1]),
    ],
    backdrop: { kind: 'clouds', level: -3, deep: '#201d28', bright: '#565c6c' },
    motes: { hex: '#ffb84d', size: 0.24, rise: 0.3, drift: 1.2, ceiling: 7, count: 170 },
    stone: { body: '#615d6d', trim: '#ffb84d' },
  },
  atmosphere: {
    road: atmosphere('#2c3a34', 40, 95, '#ffe4bc', '#4a6434', 1.8, '#e8fff6', 2.2),
    arena: atmosphere('#24302c', 40, 100, '#ffe4bc', '#4a6434', 1.8, '#e8fff6', 2.2),
  },
  arena: { dress: condorLedge, groundBeyondEdge: 0.5 },
  creatures: highPastures,
  breakable: { model: wovenBasket, shard: () => new TetrahedronGeometry(0.55).scale(1, 0.3, 1), shardColours: ['#b08a48', '#d4b060', '#ffb84d', '#7df0d0'], light: '#fff0a0' },
}
