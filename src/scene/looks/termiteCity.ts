import { TetrahedronGeometry } from 'three'
import { termiteCity } from '../creatures/models/termiteCity'
import { createRing, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { blueLantern, clayCrumbs, clayNest, claySpires, clayTower, farTower, holeFleck, laneWall, smallMound } from '../world/props/termiteProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const nestHall: Dressing = (map, materials) => {
  const ring = createRing(map)
  return {
    pieces: [
      scatterProp(laneWall(), materials, ring({ reach: 1.6, count: 30, southSize: 0.4 })),
      scatterProp(claySpires(), materials, ring({ reach: 4.5, count: 18, from: 0.1, southSize: 0.3 })),
      scatterProp(farTower(), materials, ring({ reach: 9, count: 24, from: 0.2, size: 1.3, wobble: 2.5, southSize: 0.3, facesIn: false })),
      scatterProp(blueLantern(), materials, [...ring({ reach: 0.2, count: 12, from: 0.25 }), ...mouthOf(map, 6, 1.3)]),
    ],
    glows: [],
  }
}

export const termiteCityLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#4a4a63', patch: '#54546f', accent: '#625e80', hill: '#5f5c7c', rock: '#26233a', crest: '#767298', shore: '#504e6a', bed: '#3e4a6a', arena: '#413f58', arenaPatch: '#4a4a63' },
    water: { style: 'clear', deep: '#0e0e24', deepGlint: '#7adfff', shallow: '#343c64', foam: '#c8e8ff', splash: '#d8f0ff' },
    large: [clayTower, claySpires],
    small: [smallMound, blueLantern],
    scenery: [
      scatter(clayCrumbs, 'open', 0.04, [0.6, 1.1]),
      scatter(holeFleck, 'open', 0.012, [0.6, 1]),
      scatter(smallMound, 'shore', 0.03, [0.5, 0.9]),
      { ...scatter(laneWall, 'wall', 0.22, [0.9, 1.1]), isAligned: true },
      scatter(claySpires, 'wall', 0.14, [0.8, 1.1]),
      scatter(farTower, 'crag', 0.16, [0.9, 1.5]),
      scatter(claySpires, 'crag', 0.16, [0.9, 1.3]),
      scatter(clayTower, 'crag', 0.07, [0.9, 1.3]),
      scatter(smallMound, 'crag', 0.14, [1, 1.6]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#100e1e', bright: '#34305a' },
    motes: { hex: '#7adfff', size: 0.26, rise: 0.2, drift: 0.8, ceiling: 6, count: 260 },
    stone: { body: '#565474', trim: '#7adfff' },
  },
  atmosphere: {
    road: atmosphere('#1e2040', 40, 95, '#c0ccff', '#36345a', 2, '#e8e0ff', 2.1),
    arena: atmosphere('#171832', 40, 100, '#c0ccff', '#36345a', 2, '#e8e0ff', 2.1),
  },
  arena: { dress: nestHall, groundBeyondEdge: 8 },
  creatures: termiteCity,
  breakable: { model: clayNest, shard: () => new TetrahedronGeometry(0.55).scale(1, 0.5, 1), shardColours: ['#6a6486', '#827c9c', '#46425e', '#ffd890'], light: '#ffd890' },
}
