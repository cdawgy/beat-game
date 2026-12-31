import { TetrahedronGeometry } from 'three'
import { hammerPits } from '../creatures/models/hammerPits'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { box, buildProp, glow, tube } from '../world/parts'
import { jaggedPeak } from '../world/peaks'
import { boilerWall, boltScrap, chainPost, hangingHook, slagHeap, smokeStack, stampingPress } from '../world/props/hammerPitsProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const greatAnvil: Dressing = (map, materials) => {
  const ring = createRing(map)
  const presses = ring({ reach: 2.4, count: 12, southSize: 0.35 })
  const { x, z } = map.arena.position
  return {
    pieces: [
      scatterProp(stampingPress(), materials, presses),
      scatterProp(chainPost(), materials, ring({ reach: 0.7, count: 22, from: 0.12 })),
      scatterProp(smokeStack(), materials, ring({ reach: 3.6, count: 9, from: 0.4, size: 1.2, facesIn: false })),
      scatterProp(hangingHook(), materials, [-10, 10].map((across) => ({ x: x + across, z: z - map.arena.radius + 0.5, size: 1.3 }))),
    ],
    glows: glowsAt(inward(map, presses, 2.6), 4, '#a02810'),
  }
}

const slagCask = () =>
  buildProp([
    tube('#5a5258', 0.66, 0.66, 1.3, [0, 0.65, 0], undefined, 8),
    ...[0.18, 1.12].map((height) => tube('#a0542c', 0.72, 0.72, 0.18, [0, height, 0], undefined, 8)),
    box('#9a2a28', [0.62, 0.5, 0.1], [0, 0.66, 0.66]),
    tube('#332c32', 0.5, 0.5, 0.16, [0, 1.36, 0], undefined, 8),
    glow(tube('#ff7a2a', 0.3, 0.3, 0.06, [0, 1.47, 0], undefined, 8)),
  ])

export const hammerPitsLook: Look = {
  theme: {
    surface: 'basalt',
    tiles: { path: '#40363a', patch: '#4a3e40', accent: '#7a4024', hill: '#5c4a48', rock: '#1e181c', crest: '#6a4640', shore: '#4e3430', bed: '#2a1612', arena: '#342a30', arenaPatch: '#403438' },
    water: { style: 'lava', deep: '#8a1c0c', deepGlint: '#ff7a20', shallow: '#3a201c', foam: '#c8481c', splash: '#e06020' },
    large: [stampingPress, slagHeap],
    small: [chainPost],
    scenery: [
      scatter(boltScrap, 'open', 0.008, [0.8, 1.2]),
      scatter(slagHeap, 'shore', 0.012, [0.45, 0.7]),
      { ...scatter(boilerWall, 'wall', 0.45, [0.95, 1.05]), isAligned: true },
      scatter(slagHeap, 'wall', 0.12, [0.8, 1.1]),
      scatter(smokeStack, 'crag', 0.05, [0.9, 1.4]),
      { ...scatter(stampingPress, 'crag', 0.04, [1, 1.3]), isAligned: true },
      { ...scatter(hangingHook, 'crag', 0.025, [1, 1.3]), isAligned: true },
      scatter(() => jaggedPeak('#4a3a3c', '#2c2226', '#8a3428'), 'crag', 0.25, [0.8, 1.3]),
    ],
    backdrop: { kind: 'lava', level: -3, deep: '#2c0806', bright: '#9a2c10' },
    motes: { hex: '#d8482c', size: 0.42, rise: 1.4, drift: 1.4, ceiling: 9, count: 240 },
    stone: { body: '#4c4248', trim: '#c0602c' },
  },
  atmosphere: {
    road: atmosphere('#1e0c0c', 38, 80, '#d0b4b4', '#5a1c10', 1.45, '#ffc8a0', 1.8),
    arena: atmosphere('#240a0a', 38, 86, '#d8b0b0', '#70200e', 1.55, '#ffc090', 1.9),
  },
  arena: { dress: greatAnvil, groundBeyondEdge: 0.5 },
  creatures: hammerPits,
  breakable: { model: slagCask, shard: () => new TetrahedronGeometry(0.55).scale(1, 1, 0.4), shardColours: ['#5a5258', '#a0542c', '#9a2a28', '#ff7a2a'], light: '#ff7a2a' },
}
