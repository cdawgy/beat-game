import { TetrahedronGeometry } from 'three'
import { crateredMarch } from '../creatures/models/crateredMarch'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { box, buildProp, glow, gem, rock, tube } from '../world/parts'
import { boulderStack } from '../world/peaks'
import { brokenBanner, burntStump, craterRock, palisade, siegeWreck, spentStones } from '../world/props/crateredMarchProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const siegeLine: Dressing = (map, materials) => {
  const ring = createRing(map)
  const banners = ring({ reach: 1, count: 14, southSize: 0.5 })
  return {
    pieces: [
      scatterProp(brokenBanner(), materials, banners),
      scatterProp(palisade(), materials, ring({ reach: 2.4, count: 34, from: 0.1, wobble: 0.6 })),
      scatterProp(siegeWreck(), materials, ring({ reach: 4.5, count: 7, from: 0.4, size: 1.4, wobble: 1 })),
    ],
    glows: glowsAt(inward(map, banners, 1.6), 3.5, '#ffb020'),
  }
}

const supplyChest = () =>
  buildProp([
    box('#b88440', [1.5, 0.9, 1], [0, 0.45, 0]),
    tube('#d8a450', 0.52, 0.52, 1.52, [0, 0.9, 0], [0, 0, Math.PI / 2], 8),
    ...[-0.5, 0.5].map((x) => box('#6c6470', [0.16, 1.5, 1.1], [x, 0.72, 0])),
    glow(gem('#ffe060', [0.2, 0.28, 0.12], [0, 0.85, 0.58])),
    rock('#5c4634', [0.4, 0.2, 0.35], [0.8, 0.12, 0.4]),
  ])

export const crateredMarchLook: Look = {
  theme: {
    surface: 'basalt',
    tiles: { path: '#4c3624', patch: '#59402a', accent: '#8a5c1c', hill: '#77573a', rock: '#2c1e16', crest: '#8c6c48', shore: '#4a3020', bed: '#3c2410', arena: '#3a2c22', arenaPatch: '#48362a' },
    water: { style: 'lava', deep: '#b87404', deepGlint: '#ffe060', shallow: '#332014', foam: '#ffc838', splash: '#ffd860' },
    large: [siegeWreck, brokenBanner, palisade],
    small: [craterRock],
    scenery: [
      scatter(spentStones, 'open', 0.008, [0.8, 1.2]),
      scatter(burntStump, 'open', 0.0025, [0.8, 1.2]),
      scatter(craterRock, 'shore', 0.03, [0.6, 1]),
      scatter(brokenBanner, 'wall', 0.06, [0.8, 1.2]),
      scatter(() => boulderStack('#6c5038', '#46321f'), 'crag', 0.45, [0.9, 1.4]),
      scatter(craterRock, 'crag', 0.16, [0.9, 1.6]),
      scatter(palisade, 'crag', 0.05, [0.9, 1.2]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#140c06', bright: '#33200e' },
    motes: { hex: '#ffc850', size: 0.3, rise: 1.1, drift: 1.4, ceiling: 7, count: 240 },
    stone: { body: '#6c523c', trim: '#e8b038' },
  },
  atmosphere: {
    road: atmosphere('#2a190c', 40, 90, '#ffdc9c', '#4a2c14', 1.5, '#ffd890', 1.9),
    arena: atmosphere('#22140c', 40, 90, '#e8c090', '#503010', 1.5, '#ffcc80', 1.9),
  },
  arena: { dress: siegeLine, groundBeyondEdge: 0.5 },
  creatures: crateredMarch,
  breakable: { model: supplyChest, shard: () => new TetrahedronGeometry(0.55).scale(1.3, 0.5, 0.8), shardColours: ['#b88440', '#d8a450', '#6c6470', '#ffe060'], light: '#ffd050' },
}
