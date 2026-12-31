import { OctahedronGeometry } from 'three'
import { tideFlats } from '../creatures/models/tideFlats'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { ball, box, buildProp, glow, hoop, tube } from '../world/parts'
import { boulderStack } from '../world/peaks'
import { boatRibs, mooringPost, reedClump, shellScatter, tideBell, tidePool, wreckedHull } from '../world/props/tideFlatsProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const strand: Dressing = (map, materials) => {
  const ring = createRing(map)
  const ribs = ring({ reach: 3.4, count: 12, wobble: 1, southSize: 0.45 })
  const bells = ring({ reach: 2, count: 5, from: 0.63, size: 1.3 })
  return {
    pieces: [
      scatterProp(boatRibs(), materials, ribs),
      scatterProp(tideBell(), materials, bells),
      scatterProp(mooringPost(), materials, ring({ reach: 0.5, count: 22, from: 0.1 })),
      scatterProp(reedClump(), materials, ring({ reach: 7, count: 40, size: 1.4, wobble: 4 })),
    ],
    glows: glowsAt(inward(map, bells, 2), 4, '#ffa878'),
  }
}

const crabPot = () =>
  buildProp([
    box('#b8825a', [1.6, 0.2, 1.6], [0, 0.1, 0]),
    ...[[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]].map(([x, z]) => box('#e0a878', [0.16, 1.2, 0.16], [x, 0.75, z])),
    hoop('#e0a878', 0.75, 0.09, Math.PI, [0, 1.3, 0]),
    hoop('#e0a878', 0.75, 0.09, Math.PI, [0, 1.3, 0], [0, Math.PI / 2, 0]),
    tube('#d8d0c0', 0.72, 0.72, 0.08, [0, 1.3, 0], undefined, 8),
    glow(ball('#8ff0e0', [0.4, 0.4, 0.4], [0, 0.65, 0])),
  ])

export const tideFlatsLook: Look = {
  theme: {
    surface: 'grass',
    tiles: { path: '#353b4a', patch: '#424959', accent: '#8a6a62', hill: '#6c7386', rock: '#272b3a', crest: '#868da2', shore: '#565e74', bed: '#5c6276', arena: '#363a50', arenaPatch: '#45465c' },
    water: { style: 'clear', deep: '#121c30', deepGlint: '#ffcfae', shallow: '#7492ae', foam: '#ffe4d2', splash: '#ffd8c4' },
    large: [boatRibs, wreckedHull, mooringPost],
    small: [tidePool],
    scenery: [
      scatter(shellScatter, 'open', 0.012, [0.8, 1.3]),
      scatter(reedClump, 'open', 0.014, [0.6, 1]),
      scatter(reedClump, 'shore', 0.09, [0.8, 1.3]),
      scatter(tidePool, 'shore', 0.02, [0.8, 1.2]),
      scatter(mooringPost, 'wall', 0.06, [0.8, 1.2]),
      scatter(() => boulderStack('#6a7088', '#474c62'), 'crag', 0.16, [0.8, 1.2]),
      scatter(boatRibs, 'crag', 0.04, [0.9, 1.3]),
      scatter(wreckedHull, 'crag', 0.04, [0.8, 1.2]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#10141f', bright: '#3a3446' },
    motes: { hex: '#ffd0b4', size: 0.3, rise: 0.25, drift: 1.6, ceiling: 6, count: 180 },
    stone: { body: '#6a7088', trim: '#d9a488' },
  },
  atmosphere: {
    road: atmosphere('#2a2634', 40, 88, '#ffc8ac', '#3a4058', 1.5, '#ffd0b0', 1.8),
    arena: atmosphere('#241c2e', 40, 86, '#e8b0b8', '#2c3450', 1.5, '#ffc4a4', 1.9),
  },
  arena: { dress: strand, groundBeyondEdge: 0.5 },
  creatures: tideFlats,
  breakable: { model: crabPot, shard: () => new OctahedronGeometry(0.44).scale(0.4, 1.3, 0.4), shardColours: ['#e0a878', '#b8825a', '#ffd9c0', '#8ff0e0'], light: '#ffc2a0' },
}
