import { BoxGeometry } from 'three'
import { barrelYards } from '../creatures/models/barrelYards'
import { createRing, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { beerBarrel, brickStore, caskRack, dockCrane, mooringPost, sackPile, sawtoothRoof, steamValve, yardGrit } from '../world/props/yardProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const loadingDock: Dressing = (map, materials) => {
  const ring = createRing(map)
  return {
    pieces: [
      scatterProp(caskRack(), materials, ring({ reach: 1.6, count: 26, southSize: 0.4 })),
      scatterProp(brickStore(), materials, ring({ reach: 4, count: 24, from: 0.1, southSize: 0.3 })),
      scatterProp(dockCrane(), materials, ring({ reach: 6, count: 8, from: 0.35, southSize: 0.3 })),
      scatterProp(mooringPost(), materials, [...ring({ reach: 0.4, count: 16, from: 0.2 }), ...mouthOf(map, 6, 1.5)]),
    ],
    glows: [],
  }
}

export const barrelYardsLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#4a3a34', patch: '#55433a', accent: '#5a4a48', hill: '#6b5446', rock: '#2a2226', crest: '#8a6e5c', shore: '#54423c', bed: '#3a6478', arena: '#40332f', arenaPatch: '#4a3a34' },
    water: { style: 'clear', deep: '#0a1c34', deepGlint: '#8fd0ff', shallow: '#3a7aa0', foam: '#e0f4ff', splash: '#c0e8ff' },
    large: [caskRack, dockCrane],
    small: [steamValve, mooringPost],
    scenery: [
      scatter(yardGrit, 'open', 0.014, [0.8, 1.2]),
      scatter(mooringPost, 'shore', 0.03, [0.7, 0.9]),
      { ...scatter(brickStore, 'wall', 0.5, [0.95, 1.15]), isAligned: true },
      scatter(sawtoothRoof, 'crag', 0.3, [0.9, 1.25]),
      scatter(caskRack, 'crag', 0.08, [0.9, 1.2]),
      scatter(sackPile, 'crag', 0.06, [1, 1.4]),
      scatter(dockCrane, 'crag', 0.025, [0.8, 1.1]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#16121c', bright: '#3a2c40' },
    motes: { hex: '#ff9a4a', size: 0.26, rise: 0.7, drift: 1.1, ceiling: 7, count: 200 },
    stone: { body: '#5e4a48', trim: '#8fd0ff' },
  },
  atmosphere: {
    road: atmosphere('#2e2630', 40, 95, '#c0dcff', '#6b5446', 1.7, '#ffcc98', 2.2),
    arena: atmosphere('#231d28', 40, 100, '#c0dcff', '#6b5446', 1.7, '#ffcc98', 2.2),
  },
  arena: { dress: loadingDock, groundBeyondEdge: 0.5 },
  creatures: barrelYards,
  breakable: { model: beerBarrel, shard: () => new BoxGeometry(0.28, 0.85, 0.12), shardColours: ['#8a5a3a', '#b87830', '#e8e0c8', '#ff9a4a'], light: '#ffb060' },
}
