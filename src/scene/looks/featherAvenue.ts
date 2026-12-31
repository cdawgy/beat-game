import { TetrahedronGeometry } from 'three'
import { featherAvenue } from '../creatures/models/featherAvenue'
import { createRing, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { bleachers, confetti, featherDrum, floatWreck, lightTower, plumeTree, ribbonLamp, sideFloat, trumpetRest } from '../world/props/avenueProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const paradeEnd: Dressing = (map, materials) => {
  const ring = createRing(map)
  return {
    pieces: [
      scatterProp(bleachers(), materials, ring({ reach: 1.8, count: 28, southSize: 0.4 })),
      scatterProp(plumeTree(), materials, ring({ reach: 5, count: 16, from: 0.15, southSize: 0.3 })),
      scatterProp(lightTower(), materials, ring({ reach: 8, count: 12, from: 0.4, size: 1.3, southSize: 0.25 })),
      scatterProp(ribbonLamp(), materials, [...ring({ reach: 0.4, count: 16, from: 0.2 }), ...mouthOf(map, 6, 1.4)]),
    ],
    glows: [],
  }
}

export const featherAvenueLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#28406a', patch: '#304872', accent: '#307080', hill: '#3f5f94', rock: '#1a2444', crest: '#5c76a0', shore: '#334a71', bed: '#46606a', arena: '#22365a', arenaPatch: '#28406a' },
    water: { style: 'clear', deep: '#081028', deepGlint: '#4affc4', shallow: '#28608c', foam: '#d8fff4', splash: '#b8f8e8' },
    large: [floatWreck, plumeTree],
    small: [ribbonLamp, trumpetRest],
    scenery: [
      scatter(confetti, 'open', 0.025, [0.8, 1.3]),
      scatter(ribbonLamp, 'shore', 0.025, [0.7, 0.9]),
      { ...scatter(bleachers, 'wall', 0.55, [0.95, 1.15]), isAligned: true },
      scatter(plumeTree, 'crag', 0.16, [0.9, 1.4]),
      scatter(sideFloat, 'crag', 0.1, [0.9, 1.2]),
      scatter(lightTower, 'crag', 0.07, [0.9, 1.3]),
      scatter(bleachers, 'crag', 0.14, [0.9, 1.1]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#0e1425', bright: '#2c4268' },
    motes: { hex: '#ffd84a', size: 0.28, rise: 0.3, drift: 1.1, ceiling: 7, count: 230 },
    clearAtCrackedWall: 6,
    stone: { body: '#485069', trim: '#4affc4' },
  },
  atmosphere: {
    road: atmosphere('#18243f', 40, 95, '#c8f4ff', '#3f5f94', 1.8, '#fff3c9', 2.2),
    arena: atmosphere('#121c34', 40, 100, '#c8f4ff', '#3f5f94', 1.8, '#fff3c9', 2.2),
  },
  arena: { dress: paradeEnd, groundBeyondEdge: 0.5 },
  creatures: featherAvenue,
  breakable: { model: featherDrum, shard: () => new TetrahedronGeometry(0.55).scale(0.6, 0.3, 1.2), shardColours: ['#d86838', '#f0e8d8', '#ffd84a', '#4affc4'], light: '#ffd84a' },
}
