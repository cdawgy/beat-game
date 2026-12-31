import { TetrahedronGeometry } from 'three'
import { gatesOfDawn } from '../creatures/models/gatesOfDawn'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { cloudBank } from '../world/props/cloudHarbourProps'
import { bannerStandard, cloudRail, gildedPlinth, gildedVase, hangingBanner, heavenGate, openGate, rosePetals, sunCloud, sunColumn, sunInlay } from '../world/props/gatesOfDawnProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const dawnCloud = () => cloudBank('#fcd8a8', '#e08c98')

const theOpenGate: Dressing = (map, materials) => {
  const ring = createRing(map)
  const banners = ring({ reach: 1.2, count: 20, southSize: 0.6 })
  const { x, z } = map.arena.position
  return {
    pieces: [
      scatterProp(bannerStandard(), materials, banners.filter((_, index) => index % 2 === 0)),
      scatterProp(sunColumn(), materials, banners.filter((_, index) => index % 2 === 1)),
      scatterProp(cloudRail(), materials, ring({ reach: 0.2, count: 56, facesIn: false, southSize: 0.9 })),
      scatterProp(dawnCloud(), materials, ring({ reach: 2.5, count: 34, y: -1, size: 1.8, wobble: 2.5, facesIn: false, southSize: 0.8 })),
      scatterProp(sunCloud(), materials, ring({ reach: 9, count: 22, from: 0.2, y: -3, size: 1.8, wobble: 6, facesIn: false, southSize: 0.8 })),
      scatterProp(heavenGate(), materials, [{ x, z: z - map.arena.radius - 2 }]),
    ],
    glows: [...glowsAt(inward(map, banners, 2), 4, '#ffb050'), { x, z: z - map.arena.radius + 5, radius: 9, hex: '#c89040' }],
  }
}

export const gatesOfDawnLook: Look = {
  theme: {
    surface: 'basalt',
    tiles: { path: '#5e3c4c', patch: '#6e4850', accent: '#ffb020', hill: '#865e50', rock: '#3c2436', crest: '#80584a', shore: '#c89048', bed: '#8a5060', arena: '#4a3048', arenaPatch: '#62424a' },
    water: { style: 'clear', deep: '#c86878', deepGlint: '#fff0c0', shallow: '#f0a880', foam: '#fff0d0', splash: '#fff0c0' },
    large: [openGate, bannerStandard, sunColumn],
    small: [gildedPlinth],
    scenery: [
      scatter(rosePetals, 'open', 0.03, [0.8, 1.3]),
      scatter(sunInlay, 'open', 0.006, [0.8, 1.4]),
      scatter(dawnCloud, 'shore', 0.2, [0.8, 1.4]),
      scatter(cloudRail, 'shore', 0.1, [0.9, 1.1]),
      scatter(hangingBanner, 'shore', 0.02, [0.9, 1.1]),
    ],
    backdrop: { kind: 'clouds', level: -9, deep: '#b4506c', bright: '#f4bc70' },
    motes: { hex: '#ffd870', size: 0.24, rise: 0.6, drift: 1.2, ceiling: 9, count: 200 },
    stone: { body: '#c8a890', trim: '#e0a63c' },
  },
  atmosphere: {
    road: atmosphere('#d88c80', 46, 112, '#fff0d8', '#b85870', 1.4, '#ffd090', 1.8),
    arena: atmosphere('#e0987c', 46, 115, '#fff0d8', '#b85870', 1.4, '#ffd890', 1.8),
  },
  arena: { dress: theOpenGate, groundBeyondEdge: 0.5 },
  creatures: gatesOfDawn,
  falling: 'dissolving',
  breakable: { model: gildedVase, shard: () => new TetrahedronGeometry(0.6).scale(1, 1, 0.35), shardColours: ['#e0a63c', '#f4cc74', '#c8486c', '#fff0dc'], light: '#ffd870' },
}
