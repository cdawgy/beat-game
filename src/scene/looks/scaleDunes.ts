import { OctahedronGeometry } from 'three'
import { scaleDunes } from '../creatures/models/scaleDunes'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { ball, buildProp, cone, glow, hoop, tube } from '../world/parts'
import { jaggedPeak } from '../world/peaks'
import { bleachedPalm, caravanLamp, caravanTent, ribBone, sandHeap, scaleRidge, waterJars } from '../world/props/scaleDunesProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const caravanserai: Dressing = (map, materials) => {
  const ring = createRing(map)
  const lamps = ring({ reach: 0.9, count: 16, southSize: 0.6 })
  return {
    pieces: [
      scatterProp(caravanLamp(), materials, lamps),
      scatterProp(caravanTent(), materials, ring({ reach: 3.4, count: 11, from: 0.2, wobble: 1.5 })),
      scatterProp(bleachedPalm(), materials, ring({ reach: 2.2, count: 9, from: 0.6, size: 1.2, wobble: 2, facesIn: false })),
      scatterProp(waterJars(), materials, ring({ reach: 0.4, count: 9, from: 0.4, facesIn: false })),
    ],
    glows: glowsAt(inward(map, lamps, 1.5), 3.5, '#ffb030'),
  }
}

const saffronUrn = () =>
  buildProp([
    tube('#127a78', 0.42, 0.3, 0.24, [0, 0.12, 0], undefined, 8),
    ball('#22b4a8', [0.72, 0.68, 0.72], [0, 0.85, 0]),
    tube('#fff0c8', 0.74, 0.74, 0.16, [0, 0.95, 0], undefined, 8),
    tube('#22b4a8', 0.28, 0.42, 0.45, [0, 1.6, 0], undefined, 8),
    tube('#f4a81e', 0.46, 0.34, 0.16, [0, 1.9, 0], undefined, 8),
    cone('#f4a81e', 0.3, 0.4, [0, 2.15, 0]),
    glow(hoop('#ffd870', 0.5, 0.05, Math.PI * 2, [0, 1.3, 0], [Math.PI / 2, 0, 0])),
  ])

export const scaleDunesLook: Look = {
  theme: {
    surface: 'grass',
    tiles: { path: '#e8b45c', patch: '#d89a40', accent: '#2a9c90', hill: '#e0a046', rock: '#8a5020', crest: '#f4c878', shore: '#f0cc80', bed: '#1c8c88', arena: '#b87830', arenaPatch: '#c88a3c' },
    water: { style: 'clear', deep: '#066a74', deepGlint: '#8ffff0', shallow: '#22c4b8', foam: '#eafff6', splash: '#a0fff0' },
    large: [bleachedPalm, caravanTent, ribBone],
    small: [waterJars],
    scenery: [
      scatter(sandHeap, 'open', 0.004, [0.7, 1.3]),
      scatter(ribBone, 'open', 0.0015, [0.8, 1.4]),
      scatter(bleachedPalm, 'shore', 0.04, [0.8, 1.3]),
      scatter(waterJars, 'shore', 0.008, [0.8, 1.1]),
      { ...scatter(scaleRidge, 'wall', 0.4, [0.9, 1.3]), isAligned: true },
      scatter(scaleRidge, 'crag', 0.14, [1.2, 2]),
      scatter(() => jaggedPeak('#c87c28', '#9a5c1c', '#22b4a8'), 'crag', 0.18, [0.7, 1.2]),
      scatter(caravanTent, 'crag', 0.012, [0.9, 1.2]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#5a3008', bright: '#a8641c' },
    motes: { hex: '#ffe0a0', size: 0.22, rise: 0.15, drift: 2.4, ceiling: 4, count: 300 },
    stone: { body: '#b87c38', trim: '#22b4a8' },
  },
  atmosphere: {
    road: atmosphere('#5a3418', 44, 100, '#ffe8c0', '#b86c20', 1.5, '#fff0c8', 2),
    arena: atmosphere('#381c24', 40, 92, '#d0c0e0', '#a85c28', 1.4, '#ffc880', 1.8),
  },
  arena: { dress: caravanserai, groundBeyondEdge: 0.5 },
  creatures: scaleDunes,
  breakable: { model: saffronUrn, shard: () => new OctahedronGeometry(0.5).scale(1, 0.7, 0.4), shardColours: ['#22b4a8', '#127a78', '#f4a81e', '#fff0c8'], light: '#ffd870' },
}
