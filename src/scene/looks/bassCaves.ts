import { OctahedronGeometry } from 'three'
import { bassCaves } from '../creatures/models/bassCaves'
import { createRing, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { jaggedPeak } from '../world/peaks'
import { bassCrystals, blueCrystalBreakable, brokenColumn, dripStone, glowCaps, hallColumn, stalagmites } from '../world/props/bassProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const echoHall: Dressing = (map, materials) => {
  const ring = createRing(map)
  const columns = ring({ reach: 2.2, count: 14, southSize: 0.35 })
  const crystals = [...ring({ reach: 0.6, count: 14, from: 0.22, size: 1.3 }), ...mouthOf(map, 6, 1.6)]
  return {
    pieces: [
      scatterProp(hallColumn(), materials, columns),
      scatterProp(bassCrystals(), materials, crystals),
      scatterProp(stalagmites(), materials, ring({ reach: 4.6, count: 40, wobble: 2, facesIn: false, size: 1.5, southSize: 0.4 })),
    ],
    glows: [],
  }
}

export const bassCavesLook: Look = {
  theme: {
    surface: 'basalt',
    tiles: { path: '#1a2146', patch: '#202a55', accent: '#363474', hill: '#2c3a72', rock: '#0e1230', crest: '#56618e', shore: '#1d2651', bed: '#0c1030', arena: '#151a3c', arenaPatch: '#1a2146' },
    water: { style: 'glowing', deep: '#010209', deepGlint: '#4ad8ff', shallow: '#101c4a', foam: '#8a9cf0', splash: '#6ab0ff' },
    large: [hallColumn, stalagmites],
    small: [brokenColumn, dripStone],
    scenery: [
      scatter(glowCaps, 'open', 0.012, [0.6, 1.1]),
      scatter(bassCrystals, 'shore', 0.05, [0.5, 0.9]),
      scatter(stalagmites, 'wall', 0.28, [0.8, 1.2]),
      scatter(hallColumn, 'crag', 0.09, [0.9, 1.5]),
      scatter(bassCrystals, 'crag', 0.07, [1, 1.7]),
      scatter(() => jaggedPeak('#3a4a88', '#26326a', '#7a8cd0'), 'crag', 0.32, [0.8, 1.3]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#05071a', bright: '#202a58' },
    motes: { hex: '#4ad8ff', size: 0.3, rise: 0.3, drift: 0.6, ceiling: 7, count: 160 },
    stone: { body: '#33427e', trim: '#8a6bff' },
    clearAtCrackedWall: 6,
  },
  atmosphere: {
    road: atmosphere('#0a0e28', 36, 80, '#c8c0ff', '#1a2250', 1.5, '#a4ecff', 1.7),
    arena: atmosphere('#090b22', 38, 85, '#c0b0ff', '#1a2250', 1.5, '#b0d8ff', 1.8),
  },
  arena: { dress: echoHall, groundBeyondEdge: 0.5 },
  creatures: bassCaves,
  breakable: { model: blueCrystalBreakable, shard: () => new OctahedronGeometry(0.42).scale(0.55, 1.4, 0.55), shardColours: ['#3ab0e0', '#4ac8f0', '#d8f8ff', '#8a6bff'], light: '#4ad8ff' },
}
