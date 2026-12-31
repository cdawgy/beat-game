import { OctahedronGeometry } from 'three'
import { mountain } from '../creatures/models/mountain'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { buildProp, cone, glow, rock, tube, type Triple } from '../world/parts'
import { jaggedPeak } from '../world/peaks'
import { grassTuft } from '../world/props/plainsProps'
import { cliffRock, iceCrystal, snowBoulder, snowPine, standingStone } from '../world/props/mountainProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const summit: Dressing = (map, materials) => {
  const ring = createRing(map)
  const stones = ring({ reach: 1.2, count: 14, southSize: 0.5 })
  return {
    pieces: [
      scatterProp(standingStone(), materials, stones),
      scatterProp(cliffRock(), materials, ring({ reach: 2.6, count: 70, y: -2.6, wobble: 0.8, facesIn: false })),
      scatterProp(cliffRock(), materials, ring({ reach: 0.4, count: 40, from: 0.04, y: -6, size: 2.2, wobble: 0.6, facesIn: false, southSize: 0.8 })),
    ],
    glows: glowsAt(inward(map, stones, 1.6), 3.5, '#4aa8ff'),
  }
}

const prism = (body: string, tip: string, radius: number, height: number, [x, y, z]: Triple, lean: Triple) => {
  const shaft = tube(body, radius, radius * 0.72, height, [0, height / 2, 0], undefined, 6)
  const point = cone(tip, radius, radius * 1.5, [0, height + radius * 0.75, 0], undefined, 6)
  for (const { geometry } of [shaft, point]) geometry.rotateX(lean[0]).rotateZ(lean[2]).rotateY(lean[1]).translate(x, y, z)
  return [shaft, point]
}

const iceCluster = () =>
  buildProp([
    rock('#2c5f78', [1.05, 0.3, 1], [0, 0.08, 0]),
    ...prism('#3fc4c6', '#d9fff6', 0.52, 1.5, [0, 0, 0], [0, 0.3, 0.06]),
    ...prism('#58d6cf', '#eafffb', 0.36, 1.05, [0.45, 0, 0.2], [0.15, 0, -0.55]),
    ...prism('#2fa9b8', '#c4fff2', 0.36, 0.95, [-0.45, 0, 0.1], [0.2, 0, 0.6]),
    ...prism('#6ae6d8', '#f2fffd', 0.28, 0.7, [0.05, 0, 0.5], [0.75, 0, 0]),
    glow(rock('#ff9ad8', [0.24, 0.24, 0.24], [0.28, 0.55, 0.52])),
    glow(rock('#ff9ad8', [0.16, 0.16, 0.16], [-0.32, 0.4, 0.55])),
  ])

export const mountainLook: Look = {
  theme: {
    surface: 'snow',
    tiles: { path: '#2e3850', patch: '#414c68', accent: '#8a9ec0', hill: '#66769a', rock: '#333c58', crest: '#8496bc', shore: '#5c6c90', bed: '#3a5c80', arena: '#2c3552', arenaPatch: '#3c486a' },
    water: { style: 'ice', deep: '#031838', deepGlint: '#9fd8ff', shallow: '#8cc4e4', foam: '#f4fcff', splash: '#ffffff' },
    large: [snowPine, snowBoulder],
    small: [iceCrystal],
    scenery: [
      scatter(() => grassTuft('#8aa0b8'), 'open', 0.03, [0.5, 0.8]),
      scatter(iceCrystal, 'shore', 0.05, [0.6, 1]),
      scatter(snowPine, 'wall', 0.14, [0.7, 1.1]),
      scatter(() => jaggedPeak('#55658c', '#3a4668', '#e8f2ff'), 'crag', 0.55, [0.9, 1.5]),
      scatter(cliffRock, 'crag', 0.18, [0.7, 1.1]),
      scatter(snowPine, 'crag', 0.07, [0.8, 1.2]),
    ],
    backdrop: { kind: 'clouds', level: -9, deep: '#54709c', bright: '#d8e6fa' },
    motes: { hex: '#ffffff', size: 0.26, rise: -1.8, drift: 1.6, ceiling: 12, count: 420 },
    stone: { body: '#66738f', trim: '#dceaf8' },
  },
  atmosphere: {
    road: atmosphere('#7794b8', 40, 100, '#dcecff', '#405070', 1.7, '#f4f8ff', 2.2),
    arena: atmosphere('#56719c', 40, 105, '#cfe2ff', '#34406a', 1.6, '#e8f0ff', 2.3),
  },
  arena: { dress: summit, groundBeyondEdge: 0.5 },
  creatures: mountain,
  breakable: { model: iceCluster, shard: () => new OctahedronGeometry(0.42).scale(0.55, 1.4, 0.55), shardColours: ['#3fc4c6', '#6ae6d8', '#d9fff6', '#ff9ad8'], light: '#7dffe8' },
}
