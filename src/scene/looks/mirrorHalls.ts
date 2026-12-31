import { TetrahedronGeometry } from 'three'
import { mirrorHalls } from '../creatures/models/mirrorHalls'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { ball, box, buildProp, gem, glow, tube } from '../world/parts'
import { chandelier, chromeColumn, dressingTable, floorStrip, tallMirror, velvetDrape, velvetRope } from '../world/props/mirrorHallsProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const dressingRoom: Dressing = (map, materials) => {
  const ring = createRing(map)
  const mirrors = ring({ reach: 2, count: 18, size: 1.5 })
  const columns = ring({ reach: 3.4, count: 12, from: 0.26 })
  return {
    pieces: [
      scatterProp(tallMirror(), materials, mirrors),
      scatterProp(chromeColumn(), materials, columns),
      scatterProp(chandelier(), materials, ring({ reach: 0.5, count: 9, from: 0.1, y: 0.5 })),
    ],
    glows: glowsAt(inward(map, mirrors, 2.6), 3.5, '#ff3fb0'),
  }
}

const perfume = () =>
  buildProp([
    box('#c81e86', [0.95, 0.9, 0.6], [0, 0.48, 0]),
    box('#ff6ac4', [0.75, 0.2, 0.45], [0, 1.03, 0]),
    tube('#e8eefc', 0.2, 0.2, 0.35, [0, 1.3, 0], undefined, 8),
    ball('#c8d2e8', [0.32, 0.26, 0.32], [0, 1.65, 0]),
    glow(gem('#ffd8f0', [0.16, 0.24, 0.1], [0, 0.55, 0.34])),
  ])

export const mirrorHallsLook: Look = {
  theme: {
    surface: 'grass',
    tiles: { path: '#17131f', patch: '#211b2e', accent: '#4c1030', hill: '#2a2440', rock: '#100c18', crest: '#8a96b4', shore: '#2c2440', bed: '#241838', arena: '#1e1428', arenaPatch: '#4c1030' },
    water: { style: 'glowing', deep: '#14041a', deepGlint: '#ff6ac4', shallow: '#8a2a6a', foam: '#ffd0ec', splash: '#ff9ad4' },
    large: [tallMirror, dressingTable],
    small: [velvetRope],
    scenery: [
      scatter(floorStrip, 'open', 0.012, [0.9, 1.2]),
      scatter(chandelier, 'open', 0.003, [0.9, 1.2]),
      { ...scatter(tallMirror, 'wall', 0.4, [0.9, 1.1]), isAligned: true },
      scatter(velvetDrape, 'wall', 0.16, [0.9, 1.15]),
      scatter(chromeColumn, 'crag', 0.07, [0.7, 1]),
      scatter(velvetDrape, 'crag', 0.1, [1.1, 1.5]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#09060d', bright: '#1c1228' },
    motes: { hex: '#ffc8e8', size: 0.22, rise: 0.2, drift: 0.4, ceiling: 6, count: 120 },
    stone: { body: '#4a4262', trim: '#ff3fb0' },
  },
  atmosphere: {
    road: atmosphere('#100a18', 38, 80, '#d8d0f4', '#48183c', 1.6, '#ffc0e4', 1.6),
    arena: atmosphere('#160a1c', 38, 82, '#e8d0f8', '#501a40', 1.6, '#ffd0ec', 1.7),
  },
  arena: { dress: dressingRoom, groundBeyondEdge: 0.5 },
  creatures: mirrorHalls,
  breakable: { model: perfume, shard: () => new TetrahedronGeometry(0.6).scale(1, 1, 0.2), shardColours: ['#ff6ac4', '#c81e86', '#e8eefc', '#a8f4ff'], light: '#ff9ad4' },
}
