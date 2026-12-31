import { IcosahedronGeometry } from 'three'
import { sleepersField } from '../creatures/models/sleepersField'
import { createRing, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { ball, buildProp, cone, dome, glow, tube } from '../world/parts'
import { dreamFlowers, forgottenBed, giantBloom, loosePillow, sleeper, tallReeds } from '../world/props/sleepersFieldProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const lullabyBed: Dressing = (map, materials) => {
  const ring = createRing(map)
  return {
    pieces: [
      scatterProp(sleeper(), materials, ring({ reach: 1.8, count: 22, size: 1.2, southSize: 0.8 })),
      scatterProp(giantBloom(), materials, ring({ reach: 4.5, count: 16, size: 1.5, wobble: 2, facesIn: false })),
      scatterProp(dreamFlowers('#e880b0'), materials, ring({ reach: 0.5, count: 30, from: 0.1, size: 1.1 })),
    ],
    glows: [],
  }
}

const dreamBud = () =>
  buildProp([
    tube('#4a6a80', 0.12, 0.3, 0.5, [0, 0.25, 0]),
    ball('#c86a9c', [0.52, 0.62, 0.52], [0, 0.95, 0]),
    ...[0, 1, 2, 3, 4].map((petal) => cone('#f0a8cc', 0.26, 0.95, [Math.sin(petal * 1.257) * 0.46, 1.02, Math.cos(petal * 1.257) * 0.46], [Math.cos(petal * 1.257) * 0.3, 0, -Math.sin(petal * 1.257) * 0.3], 4)),
    glow(dome('#d8b0f0', 0.26, 0.9, [0, 1.48, 0])),
    cone('#5a7890', 0.3, 0.8, [0.4, 0.35, 0], [0, 0, -1], 4),
  ])

export const sleepersFieldLook: Look = {
  theme: {
    surface: 'grass',
    tiles: { path: '#2b285e', patch: '#393377', accent: '#5e418f', hill: '#464197', rock: '#1e1b41', crest: '#3e397c', shore: '#4e3b82', bed: '#463b92', arena: '#392e6c', arenaPatch: '#4e397f' },
    water: { style: 'clear', deep: '#100c34', deepGlint: '#f0a0d0', shallow: '#6054a8', foam: '#ffd8ec', splash: '#f8c0e0' },
    large: [giantBloom, forgottenBed],
    small: [loosePillow],
    scenery: [
      scatter(sleeper, 'open', 0.007, [0.9, 1.1]),
      scatter(() => dreamFlowers('#e880b0'), 'open', 0.02, [0.7, 1.1]),
      scatter(() => dreamFlowers('#9a80e0'), 'open', 0.014, [0.6, 1]),
      scatter(tallReeds, 'shore', 0.1, [0.8, 1.2]),
      scatter(tallReeds, 'wall', 0.22, [0.9, 1.4]),
      scatter(giantBloom, 'crag', 0.16, [0.8, 1.4]),
      scatter(forgottenBed, 'crag', 0.04, [0.9, 1.1]),
      scatter(() => dreamFlowers('#e880b0'), 'crag', 0.25, [1.2, 1.8]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#0e0a2a', bright: '#241c4a' },
    motes: { hex: '#5a2a4a', size: 0.28, rise: 0.35, drift: 1, ceiling: 5, count: 60 },
    stone: { body: '#58508a', trim: '#e890bc' },
  },
  atmosphere: {
    road: atmosphere('#141036', 36, 80, '#b0a0f8', '#3a1c48', 1.5, '#ffd0e0', 1.7),
    arena: atmosphere('#1a1240', 38, 88, '#c0a8f8', '#46204e', 1.6, '#ffc8dc', 1.9),
  },
  arena: { dress: lullabyBed, groundBeyondEdge: 0.5 },
  creatures: sleepersField,
  breakable: { model: dreamBud, shard: () => new IcosahedronGeometry(0.34, 0).scale(1, 0.4, 1.3), shardColours: ['#f0a8cc', '#c86a9c', '#e8e0ff', '#ffd0e4'], light: '#ffb0d8' },
}
