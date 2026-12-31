import { OctahedronGeometry } from 'three'
import { sunstonePlaza } from '../creatures/models/sunstonePlaza'
import { createRing, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { brazier, calendarStone, glyphWall, goldChips, offeringBench, serpentAltar, steppedTower, sunBanner, sunstone } from '../world/props/plazaProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const kingsCourt: Dressing = (map, materials) => {
  const ring = createRing(map)
  return {
    pieces: [
      scatterProp(glyphWall(), materials, ring({ reach: 1.8, count: 28, southSize: 0.4 })),
      scatterProp(sunBanner(), materials, ring({ reach: 3.8, count: 14, from: 0.15, southSize: 0.3 })),
      scatterProp(calendarStone(), materials, ring({ reach: 8, count: 7, from: 0.45, size: 1.3, southSize: 0.25 })),
      scatterProp(steppedTower(), materials, ring({ reach: 10, count: 14, from: 0.2, size: 1.8, southSize: 0.25 })),
      scatterProp(brazier(), materials, [...ring({ reach: 0.4, count: 14, from: 0.2 }), ...mouthOf(map, 6, 1.4)]),
    ],
    glows: [],
  }
}

export const sunstonePlazaLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#5c4a34', patch: '#66543a', accent: '#856c36', hill: '#80673f', rock: '#33283a', crest: '#8c7a5c', shore: '#64533e', bed: '#4a6460', arena: '#4e3f2c', arenaPatch: '#5c4a34' },
    water: { style: 'clear', deep: '#101828', deepGlint: '#58e0ff', shallow: '#2c6878', foam: '#e0fcff', splash: '#c0f4ff' },
    large: [steppedTower, serpentAltar],
    small: [brazier, offeringBench],
    scenery: [
      scatter(goldChips, 'open', 0.016, [0.8, 1.3]),
      scatter(brazier, 'shore', 0.02, [0.7, 0.9]),
      { ...scatter(glyphWall, 'wall', 0.55, [0.95, 1.15]), isAligned: true },
      scatter(steppedTower, 'crag', 0.16, [0.9, 1.5]),
      scatter(sunBanner, 'crag', 0.08, [0.9, 1.3]),
      scatter(serpentAltar, 'crag', 0.1, [0.9, 1.2]),
      scatter(calendarStone, 'crag', 0.03, [0.8, 1]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#1c1620', bright: '#5a482c' },
    motes: { hex: '#ffd23c', size: 0.26, rise: 0.45, drift: 0.8, ceiling: 7, count: 220 },
    stone: { body: '#5c5361', trim: '#ffd23c' },
  },
  atmosphere: {
    road: atmosphere('#3a2c38', 40, 95, '#ffecc0', '#6c5838', 1.7, '#e0f8ff', 2.1),
    arena: atmosphere('#2c2230', 40, 100, '#ffecc0', '#6c5838', 1.7, '#e0f8ff', 2.1),
  },
  arena: { dress: kingsCourt, groundBeyondEdge: 0.5 },
  creatures: sunstonePlaza,
  breakable: { model: sunstone, shard: () => new OctahedronGeometry(0.4).scale(0.7, 1.2, 0.7), shardColours: ['#ffb020', '#fff0a0', '#ffd23c', '#d8a020'], light: '#ffb020' },
}
