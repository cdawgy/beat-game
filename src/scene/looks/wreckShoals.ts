import { BoxGeometry } from 'three'
import { wreckShoals } from '../creatures/models/wreckShoals'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { box, buildProp, glow, tube } from '../world/parts'
import { jaggedPeak } from '../world/peaks'
import { barrelStack, brokenMast, driftPlanks, hullSection, oldAnchor, ropeCoil, sternWheel } from '../world/props/wreckShoalsProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const graveyard: Dressing = (map, materials) => {
  const ring = createRing(map)
  const hulls = ring({ reach: 3, count: 14, wobble: 1, southSize: 0.4 })
  const masts = ring({ reach: 6.5, count: 16, from: 0.2, size: 1.3, wobble: 3 })
  const wheels = ring({ reach: 1, count: 6, from: 0.52 })
  return {
    pieces: [
      scatterProp(hullSection(), materials, hulls),
      scatterProp(brokenMast(), materials, masts),
      scatterProp(sternWheel(), materials, wheels),
      scatterProp(barrelStack(), materials, ring({ reach: 0.8, count: 9, from: 0.2 })),
      scatterProp(oldAnchor(), materials, ring({ reach: 9, count: 16, wobble: 3, size: 1.5, facesIn: false })),
    ],
    glows: glowsAt(inward(map, wheels, 2), 4, '#38d8a0'),
  }
}

const keg = () =>
  buildProp([
    tube('#d88a44', 0.62, 0.62, 0.6, [0, 1, 0], undefined, 10),
    tube('#c07834', 0.62, 0.48, 0.7, [0, 0.35, 0], undefined, 10),
    tube('#c07834', 0.48, 0.62, 0.7, [0, 1.65, 0], undefined, 10),
    ...[0.2, 0.78, 1.24, 1.82].map((y) => tube('#46505e', 0.66, 0.66, 0.13, [0, y, 0], undefined, 10)),
    glow(tube('#60ffc0', 0.4, 0.4, 0.06, [0, 2.03, 0], undefined, 10)),
    glow(box('#60ffc0', [0.3, 0.3, 0.06], [0, 1, 0.64], [0, 0, Math.PI / 4])),
  ])

export const wreckShoalsLook: Look = {
  theme: {
    surface: 'grass',
    tiles: { path: '#18362c', patch: '#1f4838', accent: '#8a4a22', hill: '#2e6c54', rock: '#2c1c16', crest: '#4a8c68', shore: '#2c5a48', bed: '#1e5440', arena: '#3a2a20', arenaPatch: '#4a3424' },
    water: { style: 'clear', deep: '#04241c', deepGlint: '#80ffcc', shallow: '#2cb088', foam: '#e0ffee', splash: '#b0ffd8' },
    large: [hullSection, brokenMast, barrelStack],
    small: [oldAnchor],
    scenery: [
      scatter(driftPlanks, 'open', 0.012, [0.8, 1.3]),
      scatter(ropeCoil, 'open', 0.006, [0.8, 1.1]),
      scatter(driftPlanks, 'shore', 0.05, [0.9, 1.3]),
      scatter(barrelStack, 'wall', 0.06, [0.8, 1]),
      scatter(hullSection, 'wall', 0.07, [0.8, 1.1]),
      scatter(() => jaggedPeak('#4a3428', '#2e201a', '#4c9a74'), 'crag', 0.22, [0.8, 1.2]),
      scatter(brokenMast, 'crag', 0.06, [0.9, 1.4]),
      scatter(hullSection, 'crag', 0.07, [1, 1.5]),
      scatter(sternWheel, 'crag', 0.015, [0.9, 1.2]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#05140f', bright: '#1c3a2a' },
    motes: { hex: '#90ffd0', size: 0.3, rise: 0.3, drift: 1.8, ceiling: 7, count: 200 },
    stone: { body: '#6a4430', trim: '#3fc09a' },
  },
  atmosphere: {
    road: atmosphere('#0c2420', 38, 82, '#9cf0cc', '#3a2010', 1.5, '#ffc090', 1.6),
    arena: atmosphere('#1c1610', 36, 82, '#e8b888', '#103028', 1.5, '#ffb070', 1.8),
  },
  arena: { dress: graveyard, groundBeyondEdge: 0.5 },
  creatures: wreckShoals,
  breakable: { model: keg, shard: () => new BoxGeometry(0.2, 0.85, 0.12), shardColours: ['#d88a44', '#c07834', '#46505e', '#f4c888'], light: '#80ffc8' },
}
