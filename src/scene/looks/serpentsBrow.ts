import { OctahedronGeometry } from 'three'
import { serpentsBrow } from '../creatures/models/serpentsBrow'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { box, buildProp, cone, gem, glow, hoop } from '../world/parts'
import { jaggedPeak } from '../world/peaks'
import { goldHorn, incenseBowl, jadeObelisk, jadePlates, scaleShards, stormRod } from '../world/props/serpentsBrowProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const crown: Dressing = (map, materials) => {
  const ring = createRing(map)
  const bowls = ring({ reach: 0.8, count: 16, southSize: 0.55 })
  return {
    pieces: [
      scatterProp(incenseBowl(), materials, bowls),
      scatterProp(goldHorn(), materials, ring({ reach: 2.6, count: 14, size: 2, southSize: 0.25 })),
      scatterProp(jadePlates(), materials, ring({ reach: 1.2, count: 34, from: 0.1, y: -0.8, size: 1.3, southSize: 0.6 })),
      scatterProp(stormRod(), materials, ring({ reach: 4.5, count: 10, from: 0.35, size: 1.5, southSize: 0.3 })),
    ],
    glows: glowsAt(inward(map, bowls, 1.6), 4, '#50ffc0'),
  }
}

const jadeEgg = () =>
  buildProp([
    cone('#ffc838', 0.8, 0.4, [0, 0.2, 0], undefined, 8),
    cone('#2cb88a', 0.75, 1.5, [0, 1.45, 0], undefined, 7),
    cone('#1c8c68', 0.75, 0.7, [0, 0.55, 0], [Math.PI, 0, 0], 7),
    hoop('#ffc838', 0.74, 0.1, Math.PI * 2, [0, 0.82, 0], [Math.PI / 2, 0, 0]),
    box('#ffe070', [0.14, 0.7, 0.14], [0, 1.4, 0.45], [-0.45, 0, 0]),
    glow(gem('#d8fff0', [0.2, 0.3, 0.2], [0, 2.3, 0])),
  ])

export const serpentsBrowLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#247a60', patch: '#1e6c54', accent: '#c8a028', hill: '#2c9070', rock: '#0a2a24', crest: '#d8a830', shore: '#3c8c70', bed: '#0c3c34', arena: '#143c34', arenaPatch: '#1a4c40' },
    water: { style: 'clear', deep: '#04141c', deepGlint: '#80f0ff', shallow: '#146070', foam: '#d8fff8', splash: '#a0f8ff' },
    large: [jadeObelisk, goldHorn, jadePlates],
    small: [scaleShards],
    scenery: [
      scatter(scaleShards, 'open', 0.008, [0.8, 1.2]),
      scatter(stormRod, 'shore', 0.01, [0.8, 1.2]),
      { ...scatter(jadePlates, 'wall', 0.5, [0.9, 1.25]), isAligned: true },
      scatter(goldHorn, 'crag', 0.1, [1.1, 2]),
      scatter(jadePlates, 'crag', 0.2, [1.2, 1.8]),
      scatter(() => jaggedPeak('#1c6c54', '#0e3c30', '#ffc838'), 'crag', 0.2, [0.8, 1.3]),
      scatter(jadeObelisk, 'crag', 0.03, [0.9, 1.3]),
    ],
    backdrop: { kind: 'clouds', level: -6, deep: '#141c2c', bright: '#546478' },
    motes: { hex: '#d8f8ff', size: 0.2, rise: -3, drift: 1.8, ceiling: 12, count: 380 },
    stone: { body: '#1c7058', trim: '#ffc838' },
  },
  atmosphere: {
    road: atmosphere('#1a2434', 40, 92, '#c8e8ff', '#146048', 1.5, '#ffe8a8', 1.8),
    arena: atmosphere('#201c30', 40, 95, '#b8c8f0', '#1c5840', 1.5, '#ffd060', 2),
  },
  arena: { dress: crown, groundBeyondEdge: 0.5 },
  creatures: serpentsBrow,
  breakable: { model: jadeEgg, shard: () => new OctahedronGeometry(0.5).scale(0.7, 1, 0.35), shardColours: ['#2cb88a', '#46d8a4', '#ffc838', '#d8fff0'], light: '#70ffc0' },
}
