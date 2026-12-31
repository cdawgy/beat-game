import { IcosahedronGeometry } from 'three'
import { venomGardens } from '../creatures/models/venomGardens'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { buildProp, cone, glow, rock } from '../world/parts'
import { jaggedPeak } from '../world/peaks'
import { briarHedge, glowSpores, pitcherPlant, thornRose, trellisGate, venomUrn } from '../world/props/venomGardensProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const roseCourt: Dressing = (map, materials) => {
  const ring = createRing(map)
  const urns = ring({ reach: 0.9, count: 14, southSize: 0.55 })
  return {
    pieces: [
      scatterProp(venomUrn(), materials, urns),
      scatterProp(briarHedge(), materials, ring({ reach: 2.4, count: 34, from: 0.1, size: 1.3, wobble: 0.6, southSize: 0.45 })),
      scatterProp(thornRose(), materials, ring({ reach: 4.2, count: 16, size: 1.8, wobble: 1.5, facesIn: false })),
      scatterProp(trellisGate(), materials, ring({ reach: 2, count: 5, from: Math.PI / 5, size: 1.3, southSize: 0.3 })),
    ],
    glows: glowsAt(inward(map, urns, 1.6), 3.8, '#a8f020'),
  }
}

const seedBulb = () => {
  const petals = [0, 1, 2, 3, 4].map((petal) => {
    const angle = (petal / 5) * Math.PI * 2
    const leaf = cone(petal % 2 ? '#ff48bc' : '#d81c98', 0.48, 1.35, [0, 0, 0], undefined, 4)
    leaf.geometry.scale(1, 1, 0.35).rotateX(0.35).translate(0, 1.2, 0.62).rotateY(angle)
    return leaf
  })
  return buildProp([
    cone('#57901e', 0.9, 0.3, [0, 0.15, 0], undefined, 5),
    rock('#86c020', [0.68, 0.8, 0.68], [0, 0.9, 0]),
    glow(rock('#e8ff80', [0.3, 0.35, 0.3], [0, 1.75, 0])),
    ...petals,
  ])
}

export const venomGardensLook: Look = {
  theme: {
    surface: 'moss',
    tiles: { path: '#3c2c3c', patch: '#2e2430', accent: '#4e7a1c', hill: '#4a3850', rock: '#140e16', crest: '#2c4420', shore: '#4c4024', bed: '#2c5008', arena: '#2a1a30', arenaPatch: '#382440' },
    water: { style: 'glowing', deep: '#142a00', deepGlint: '#d0ff30', shallow: '#78b810', foam: '#eaffa0', splash: '#c8ff50' },
    large: [thornRose, venomUrn, trellisGate],
    small: [glowSpores],
    scenery: [
      scatter(glowSpores, 'open', 0.012, [0.7, 1.2]),
      scatter(pitcherPlant, 'shore', 0.035, [0.8, 1.4]),
      { ...scatter(briarHedge, 'wall', 0.55, [0.9, 1.25]), isAligned: true },
      scatter(thornRose, 'crag', 0.13, [1, 1.9]),
      scatter(briarHedge, 'crag', 0.2, [1.1, 1.7]),
      scatter(() => jaggedPeak('#2a1c30', '#1c1220', '#b42c88'), 'crag', 0.14, [0.7, 1.1]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#08040a', bright: '#1c1220' },
    motes: { hex: '#ff80d8', size: 0.3, rise: 0.5, drift: 1.1, ceiling: 6, count: 220 },
    stone: { body: '#4a3454', trim: '#b4f02c' },
  },
  atmosphere: {
    road: atmosphere('#120818', 38, 82, '#e0b8e8', '#2c5008', 1.6, '#f0ffd0', 1.7),
    arena: atmosphere('#180620', 36, 82, '#e8a8e0', '#3c6408', 1.6, '#ffc8f0', 1.7),
  },
  arena: { dress: roseCourt, groundBeyondEdge: 0.5 },
  creatures: venomGardens,
  breakable: { model: seedBulb, shard: () => new IcosahedronGeometry(0.42, 0).scale(1, 0.4, 1), shardColours: ['#ff48bc', '#d81c98', '#86c020', '#e8ff80'], light: '#d0ff50' },
}
