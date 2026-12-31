import { TetrahedronGeometry } from 'three'
import { blueCellar } from '../creatures/models/blueCellar'
import { createRing, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { archWall, barStool, bottleRack, bottlesDown, candleTable, microphone, smokeCurl, vaultPier, vaultRoof } from '../world/props/cellarProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const bandRoom: Dressing = (map, materials) => {
  const ring = createRing(map)
  return {
    pieces: [
      scatterProp(archWall(), materials, ring({ reach: 1.8, count: 30, southSize: 0.4 })),
      scatterProp(vaultPier(), materials, ring({ reach: 3.8, count: 16, from: 0.15, southSize: 0.3 })),
      scatterProp(bottleRack(), materials, ring({ reach: 6.2, count: 14, from: 0.4, southSize: 0.3 })),
      scatterProp(microphone(), materials, [...ring({ reach: 0.4, count: 12, from: 0.2 }), ...mouthOf(map, 6, 1.4)]),
    ],
    glows: [],
  }
}

export const blueCellarLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#1c2a4e', patch: '#233360', accent: '#2c4070', hill: '#2f4474', rock: '#0f1730', crest: '#4c64a0', shore: '#223258', bed: '#2c5088', arena: '#192546', arenaPatch: '#1c2a4e' },
    water: { style: 'clear', deep: '#050a1c', deepGlint: '#5a9cff', shallow: '#2a5aa8', foam: '#d8e8ff', splash: '#b8d4ff' },
    large: [vaultPier, bottleRack],
    small: [barStool, microphone],
    scenery: [
      scatter(bottlesDown, 'open', 0.014, [0.8, 1.2]),
      scatter(barStool, 'shore', 0.025, [0.7, 0.9]),
      { ...scatter(archWall, 'wall', 0.5, [0.95, 1.15]), isAligned: true },
      scatter(vaultRoof, 'crag', 0.3, [0.9, 1.25]),
      scatter(vaultPier, 'crag', 0.07, [0.8, 1.1]),
      scatter(bottleRack, 'crag', 0.05, [0.8, 1.1]),
      scatter(smokeCurl, 'crag', 0.08, [0.8, 1.3]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#080e22', bright: '#20305c' },
    motes: { hex: '#ffe0a0', size: 0.3, rise: 0.35, drift: 0.7, ceiling: 6, count: 220 },
    stone: { body: '#34508c', trim: '#ffe0a0' },
  },
  atmosphere: {
    road: atmosphere('#141e40', 40, 95, '#b8d0ff', '#2f4474', 2.1, '#ffe8c0', 2.3),
    arena: atmosphere('#101836', 40, 100, '#b8d0ff', '#2f4474', 2.1, '#ffe8c0', 2.3),
  },
  arena: { dress: bandRoom, groundBeyondEdge: 0.5 },
  creatures: blueCellar,
  breakable: { model: candleTable, shard: () => new TetrahedronGeometry(0.55).scale(1, 0.4, 1), shardColours: ['#8a2c62', '#ffe0a0', '#5a9cff', '#c89848'], light: '#ffe0a0' },
}
