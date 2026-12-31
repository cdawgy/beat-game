import { TetrahedronGeometry } from 'three'
import { sunsGrave } from '../creatures/models/sunsGrave'
import { createRing, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { box, buildProp, gem, glow, tube } from '../world/parts'
import { jaggedPeak } from '../world/peaks'
import { ashSpire, cinderRocks, crackedCrust, fallenRay, sunShard, watcherStatue } from '../world/props/sunsGraveProps'
import { createRisingSun } from '../world/risingSun'
import { scatter } from '../world/themes'
import type { Look } from './look'

const crater: Dressing = (map, materials) => {
  const ring = createRing(map)
  return {
    pieces: [
      scatterProp(sunShard(), materials, ring({ reach: 4, count: 20, size: 1.6, wobble: 2 })),
      scatterProp(watcherStatue(), materials, ring({ reach: 1.2, count: 10, from: 0.3, size: 1.2, southSize: 0.4 })),
      scatterProp(fallenRay(), materials, ring({ reach: 1.6, count: 12, size: 1.4, southSize: 0.6 })),
    ],
    glows: [],
  }
}

const goldSeed = () =>
  buildProp([
    tube('#3a3444', 0.55, 0.7, 0.24, [0, 0.12, 0], undefined, 6),
    gem('#2c2634', [0.62, 0.78, 0.62], [0, 0.88, 0]),
    glow(gem('#e0a820', [0.36, 0.96, 0.36], [0, 0.92, 0])),
    box('#4a4256', [0.16, 0.6, 0.16], [0.5, 0.5, 0.1], [0, 0, -0.4]),
    box('#4a4256', [0.16, 0.5, 0.16], [-0.48, 0.42, -0.15], [0, 0, 0.5]),
  ])

export const sunsGraveLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#2d2a39', patch: '#393348', accent: '#5d4830', hill: '#483f57', rock: '#181521', crest: '#544863', shore: '#393345', bed: '#2d2748', arena: '#332d3f', arenaPatch: '#4b3f48' },
    water: { style: 'glowing', deep: '#06040c', deepGlint: '#c89020', shallow: '#54401c', foam: '#ffe8a0', splash: '#ffd870' },
    large: [sunShard, watcherStatue, ashSpire],
    small: [cinderRocks],
    scenery: [
      scatter(cinderRocks, 'open', 0.008, [0.6, 1.1]),
      scatter(crackedCrust, 'open', 0.006, [0.8, 1.3]),
      scatter(crackedCrust, 'shore', 0.05, [0.8, 1.2]),
      scatter(cinderRocks, 'wall', 0.2, [1, 1.6]),
      scatter(ashSpire, 'crag', 0.1, [0.9, 1.4]),
      scatter(sunShard, 'crag', 0.09, [0.9, 1.4]),
      scatter(() => jaggedPeak('#2a2634', '#181622', '#8a6a24'), 'crag', 0.3, [0.8, 1.2]),
      scatter(watcherStatue, 'wall', 0.012, [0.9, 1.2]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#04030a', bright: '#14101c' },
    motes: { hex: '#5a4008', size: 0.24, rise: 0.6, drift: 0.6, ceiling: 6, count: 50 },
    stone: { body: '#463e52', trim: '#c89830' },
  },
  atmosphere: {
    road: atmosphere('#08060c', 36, 78, '#a8a0c8', '#2e2008', 1.4, '#ffe4a0', 1.7),
    arena: atmosphere('#0a0710', 38, 88, '#b0a0c8', '#3a2806', 1.5, '#ffdc88', 1.9),
  },
  arena: { dress: crater, groundBeyondEdge: 0.5 },
  daybreak: {
    bars: 4,
    atmosphere: atmosphere('#f4bc68', 56, 130, '#ffe8b0', '#a86c20', 1.7, '#ffe4a8', 2),
    tiles: { path: '#b88430', patch: '#ac7828', accent: '#e8c060', hill: '#c49038', rock: '#6a4614', crest: '#d8a848', shore: '#c09444', bed: '#8c6824', arena: '#bc8c34', arenaPatch: '#d0a048' },
    backdrop: { deep: '#a86c1c', bright: '#f4c060' },
    rising: createRisingSun,
  },
  creatures: sunsGrave,
  breakable: { model: goldSeed, shard: () => new TetrahedronGeometry(0.4), shardColours: ['#e0a820', '#ffd860', '#4a4256', '#2c2634'], light: '#ffd050' },
}
