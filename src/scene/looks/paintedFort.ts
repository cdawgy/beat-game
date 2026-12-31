import { BoxGeometry } from 'three'
import { paintedFort } from '../creatures/models/paintedFort'
import { createRing, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { jaggedPeak } from '../world/peaks'
import { flagPole, flowerCannon, flowerPatch, fortBastion, fortTurret, fortWall, paintedBarrel, shotPile } from '../world/props/fortProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const paradeGround: Dressing = (map, materials) => {
  const ring = createRing(map)
  const turrets = ring({ reach: 2.6, count: 9, southSize: 0.35 })
  return {
    pieces: [
      scatterProp(fortWall(), materials, ring({ reach: 1.4, count: 34, southSize: 0.4 })),
      scatterProp(fortTurret(), materials, turrets),
      scatterProp(flowerCannon(), materials, [...ring({ reach: 0.2, count: 10, from: 0.2, size: 1.2 }), ...mouthOf(map, 6, 1.6)]),
      scatterProp(flagPole(), materials, ring({ reach: 4.4, count: 20, wobble: 1, facesIn: false, size: 1.3 })),
    ],
    glows: [],
  }
}

export const paintedFortLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#2f4a5c', patch: '#385b6b', accent: '#3c6478', hill: '#4a7a86', rock: '#24324a', crest: '#6e959e', shore: '#375668', bed: '#347c7f', arena: '#2a3f54', arenaPatch: '#2f4a5c' },
    water: { style: 'clear', deep: '#041a30', deepGlint: '#3ff0d0', shallow: '#2a90a8', foam: '#e0fffa', splash: '#c0f8ff' },
    large: [fortTurret, fortBastion],
    small: [flowerCannon, shotPile],
    scenery: [
      scatter(flowerPatch, 'open', 0.016, [0.7, 1.1]),
      scatter(shotPile, 'shore', 0.02, [0.6, 0.9]),
      { ...scatter(fortWall, 'wall', 0.45, [0.9, 1.15]), isAligned: true },
      scatter(fortTurret, 'crag', 0.07, [0.8, 1.3]),
      scatter(flagPole, 'crag', 0.09, [0.8, 1.2]),
      scatter(flowerCannon, 'crag', 0.04, [0.9, 1.3]),
      scatter(() => jaggedPeak('#34486a', '#24324a', '#8a78b8'), 'crag', 0.2, [0.6, 1]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#10182a', bright: '#3b5d6e' },
    motes: { hex: '#ff9d3c', size: 0.3, rise: -0.7, drift: 1.4, ceiling: 9, count: 260 },
    stone: { body: '#46607c', trim: '#3ff0d0' },
  },
  atmosphere: {
    road: atmosphere('#1a2a40', 40, 95, '#d0f4ff', '#24324a', 1.4, '#ffd4a8', 1.8),
    arena: atmosphere('#182238', 40, 100, '#d0e8ff', '#24324a', 1.4, '#ffc890', 1.9),
  },
  arena: { dress: paradeGround, groundBeyondEdge: 0.5 },
  creatures: paintedFort,
  breakable: { model: paintedBarrel, shard: () => new BoxGeometry(0.3, 0.9, 0.14), shardColours: ['#ff9d3c', '#3ff0d0', '#e860a8', '#f4d040'], light: '#ff9d3c' },
}
