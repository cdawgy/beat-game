import { BoxGeometry } from 'three'
import { lightlessVillage } from '../creatures/models/lightlessVillage'
import { createRing, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { box, buildProp, cone, glow, hoop, tube } from '../world/parts'
import { jaggedPeak } from '../world/peaks'
import { ashDrift, coldLamp, leaningChimney, picketFence, shutHouse, villageWell } from '../world/props/lightlessVillageProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const snuffedSquare: Dressing = (map, materials) => {
  const ring = createRing(map)
  return {
    pieces: [
      scatterProp(shutHouse(), materials, ring({ reach: 4, count: 14, size: 1.3, southSize: 0.3 })),
      scatterProp(coldLamp(), materials, ring({ reach: 0.8, count: 12, from: 0.22, size: 1.4 })),
      scatterProp(picketFence(), materials, ring({ reach: 1.4, count: 30, southSize: 0.6 })),
    ],
    glows: [],
  }
}

const deadLantern = () =>
  buildProp([
    tube('#4a4450', 0.45, 0.55, 0.18, [0, 0.09, 0], undefined, 6),
    box('#6a5a48', [0.75, 0.9, 0.75], [0, 0.65, 0]),
    glow(box('#d8a838', [0.55, 0.62, 0.78], [0, 0.65, 0])),
    ...[-0.34, 0.34].flatMap((x) => [-0.34, 0.34].map((z) => box('#2a242c', [0.12, 1, 0.12], [x, 0.66, z]))),
    cone('#8a8494', 0.68, 0.45, [0, 1.35, 0], [0, Math.PI / 4, 0], 4),
    hoop('#8a8494', 0.2, 0.05, Math.PI * 2, [0, 1.72, 0]),
  ])

export const lightlessVillageLook: Look = {
  theme: {
    surface: 'snow',
    tiles: { path: '#413e47', patch: '#514a57', accent: '#aaa4b7', hill: '#696373', rock: '#2b2832', crest: '#575160', shore: '#5a5463', bed: '#414463', arena: '#4a4451', arenaPatch: '#5d5463' },
    water: { style: 'ice', deep: '#0c0c16', deepGlint: '#6a6a90', shallow: '#54546c', foam: '#c8c4d4', splash: '#dcd8e8' },
    large: [shutHouse, leaningChimney, villageWell],
    small: [ashDrift],
    scenery: [
      scatter(ashDrift, 'open', 0.014, [0.6, 1.2]),
      scatter(coldLamp, 'open', 0.003, [1, 1.2]),
      scatter(ashDrift, 'shore', 0.05, [0.7, 1.1]),
      { ...scatter(picketFence, 'wall', 0.28, [0.9, 1.1]), isAligned: true },
      scatter(shutHouse, 'crag', 0.17, [0.9, 1.25]),
      scatter(leaningChimney, 'crag', 0.05, [0.9, 1.3]),
      scatter(() => jaggedPeak('#2e2a34', '#1e1c24', '#9a96a4'), 'crag', 0.06, [0.7, 1]),
      scatter(coldLamp, 'wall', 0.015, [1, 1.2]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#0c0a10', bright: '#1c1a22' },
    motes: { hex: '#55505c', size: 0.22, rise: -0.5, drift: 0.8, ceiling: 7, count: 60 },
    stone: { body: '#5a5660', trim: '#d8b048' },
  },
  atmosphere: {
    road: atmosphere('#100e14', 36, 78, '#a8a4c0', '#2a2420', 1.4, '#ffe0a8', 1.6),
    arena: atmosphere('#141018', 38, 86, '#b8acb8', '#32261c', 1.5, '#ffd890', 1.8),
  },
  arena: { dress: snuffedSquare, groundBeyondEdge: 0.5 },
  creatures: lightlessVillage,
  breakable: { model: deadLantern, shard: () => new BoxGeometry(0.34, 0.5, 0.08), shardColours: ['#d8a838', '#f0c860', '#6a5a48', '#8a8494'], light: '#ffd070' },
}
