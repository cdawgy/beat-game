import { zincYard } from '../creatures/models/zincYard'
import { createRing, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { jaggedPeak } from '../world/peaks'
import { bulbPole, oilDrum, paintedDrums, sheetScraps, soundTower, tyreStack, zincBarrelShards, zincFence, zincShed } from '../world/props/zincProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const speakerYard: Dressing = (map, materials) => {
  const ring = createRing(map)
  const towers = ring({ reach: 2.4, count: 12, southSize: 0.35 })
  return {
    pieces: [
      scatterProp(soundTower(), materials, towers),
      scatterProp(zincFence(), materials, ring({ reach: 0.8, count: 40, southSize: 0.45 })),
      scatterProp(bulbPole(), materials, ring({ reach: 1.6, count: 12, from: Math.PI / 12, southSize: 0.3 })),
      scatterProp(zincShed(), materials, ring({ reach: 6, count: 18, wobble: 2, facesIn: false })),
      scatterProp(paintedDrums(), materials, [...mouthOf(map, 6, 1.3), ...ring({ reach: 0.2, count: 9, from: 0.3 })]),
    ],
    glows: [],
  }
}

export const zincYardLook: Look = {
  theme: {
    surface: 'grass',
    tiles: { path: '#33304a', patch: '#3e3b57', accent: '#4c4558', hill: '#51506e', rock: '#201f33', crest: '#74738b', shore: '#383850', bed: '#46527a', arena: '#2a2840', arenaPatch: '#33304a' },
    water: { style: 'clear', deep: '#090a1c', deepGlint: '#8a6ae0', shallow: '#4a5a8a', foam: '#c8d0ff', splash: '#a8b8f0' },
    large: [zincShed, soundTower],
    small: [paintedDrums, tyreStack],
    scenery: [
      scatter(sheetScraps, 'open', 0.012, [0.7, 1.1]),
      scatter(tyreStack, 'shore', 0.03, [0.6, 0.9]),
      { ...scatter(zincFence, 'wall', 0.4, [0.85, 1.15]), isAligned: true },
      scatter(zincShed, 'crag', 0.11, [0.8, 1.2]),
      scatter(bulbPole, 'crag', 0.07, [0.8, 1.1]),
      scatter(soundTower, 'crag', 0.04, [0.8, 1.2]),
      scatter(() => jaggedPeak('#3a3956', '#26253c', '#8a8aa8'), 'crag', 0.22, [0.6, 1]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#14131f', bright: '#3d3c56' },
    motes: { hex: '#ff5fc4', size: 0.28, rise: 0.5, drift: 1, ceiling: 7, count: 150 },
    stone: { body: '#5a5980', trim: '#c8ff4a' },
  },
  atmosphere: {
    road: atmosphere('#211f36', 40, 92, '#c8c4ff', '#2a2840', 1.5, '#ffd0ea', 1.8),
    arena: atmosphere('#1a1830', 40, 95, '#c0b8f8', '#2a2840', 1.5, '#ffc0e4', 1.9),
  },
  arena: { dress: speakerYard, groundBeyondEdge: 0.5 },
  creatures: zincYard,
  breakable: { model: oilDrum, shard: zincBarrelShards, shardColours: ['#35c4cc', '#f0b030', '#c8ff4a', '#8a5ee0'], light: '#c8ff4a' },
}
