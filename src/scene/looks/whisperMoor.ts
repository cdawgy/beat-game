import { TetrahedronGeometry } from 'three'
import { whisperMoor } from '../creatures/models/whisperMoor'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { ball, buildProp, gem, glow, tube } from '../world/parts'
import { boulderStack } from '../world/peaks'
import { choirPillar, heatherClump, leaningPair, moorTor, reedTuft, silverBirchStump, standingStone, wispLights } from '../world/props/whisperMoorProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const choirRing: Dressing = (map, materials) => {
  const ring = createRing(map)
  const pillars = ring({ reach: 2.4, count: 13 })
  return {
    pieces: [
      scatterProp(choirPillar(), materials, pillars),
      scatterProp(heatherClump(), materials, ring({ reach: 0.7, count: 30, from: 0.1, size: 1.3, wobble: 1.5 })),
      scatterProp(wispLights(), materials, ring({ reach: 1.2, count: 18, from: 0.3, size: 1.4, wobble: 3 })),
    ],
    glows: glowsAt(inward(map, pillars, 2.8), 4, '#b890ff'),
  }
}

const crock = () =>
  buildProp([
    tube('#6a4a8a', 0.55, 0.42, 0.45, [0, 0.25, 0], undefined, 8),
    ball('#8a62b0', [0.62, 0.55, 0.62], [0, 0.85, 0]),
    tube('#e4e9f6', 0.64, 0.64, 0.12, [0, 0.9, 0], undefined, 8),
    tube('#8a62b0', 0.34, 0.4, 0.3, [0, 1.42, 0], undefined, 8),
    tube('#c8ccde', 0.42, 0.42, 0.12, [0, 1.6, 0], undefined, 8),
    glow(gem('#f6ecff', [0.18, 0.28, 0.18], [0, 1.9, 0])),
  ])

export const whisperMoorLook: Look = {
  theme: {
    surface: 'moss',
    tiles: { path: '#3e3852', patch: '#4a4462', accent: '#7a4a96', hill: '#5e5a7c', rock: '#2e2a40', crest: '#9a96b8', shore: '#56526c', bed: '#383e62', arena: '#38304e', arenaPatch: '#453c60' },
    water: { style: 'clear', deep: '#141430', deepGlint: '#b8c0ee', shallow: '#4a5488', foam: '#e8ecff', splash: '#c8d0ff' },
    large: [standingStone, leaningPair],
    small: [heatherClump, silverBirchStump],
    scenery: [
      scatter(heatherClump, 'open', 0.03, [0.7, 1.1]),
      scatter(reedTuft, 'shore', 0.07, [0.8, 1.3]),
      scatter(wispLights, 'shore', 0.008, [0.8, 1.2]),
      scatter(moorTor, 'wall', 0.28, [0.8, 1.15]),
      scatter(standingStone, 'crag', 0.05, [1, 1.5]),
      scatter(() => boulderStack('#6a6488', '#46405e'), 'crag', 0.14, [0.8, 1.2]),
      scatter(heatherClump, 'crag', 0.16, [1, 1.6]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#15121f', bright: '#2c2842' },
    motes: { hex: '#e0d0ff', size: 0.3, rise: 0.25, drift: 1.2, ceiling: 4, count: 170 },
    stone: { body: '#6a6488', trim: '#d8dcf0' },
  },
  atmosphere: {
    road: atmosphere('#1c1830', 34, 76, '#c8bcf0', '#2c2440', 1.5, '#e4e8ff', 1.4),
    arena: atmosphere('#171228', 36, 80, '#d0b8ff', '#281e3c', 1.5, '#f0e8ff', 1.6),
  },
  arena: { dress: choirRing, groundBeyondEdge: 0.5 },
  creatures: whisperMoor,
  breakable: { model: crock, shard: () => new TetrahedronGeometry(0.62).scale(1, 1, 0.35), shardColours: ['#8a62b0', '#6a4a8a', '#e4e9f6', '#b890e0'], light: '#d8c4ff' },
}
