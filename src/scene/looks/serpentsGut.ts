import { DodecahedronGeometry } from 'three'
import { serpentsGut } from '../creatures/models/serpentsGut'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { ball, buildProp, glow, hoop, rock } from '../world/parts'
import { jaggedPeak } from '../world/peaks'
import { bilePool, eggCluster, gutWall, lampStalk, ribPillar, sunkenBlade, swallowedHead } from '../world/props/serpentsGutProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const swallowedShrine: Dressing = (map, materials) => {
  const ring = createRing(map)
  const lamps = ring({ reach: 0.8, count: 14, southSize: 0.55 })
  return {
    pieces: [
      scatterProp(lampStalk(), materials, lamps),
      scatterProp(ribPillar(), materials, ring({ reach: 2.2, count: 22, size: 1.6, southSize: 0.3 })),
      scatterProp(gutWall(), materials, ring({ reach: 3.6, count: 30, from: 0.1, size: 1.5, wobble: 0.6, southSize: 0.4 })),
      scatterProp(swallowedHead(), materials, ring({ reach: 1.8, count: 5, from: Math.PI / 5, size: 1.4, southSize: 0.3 })),
    ],
    glows: glowsAt(inward(map, lamps, 1.5), 3.8, '#e8d820'),
  }
}

const bileSac = () =>
  buildProp([
    rock('#62202e', [0.8, 0.25, 0.8], [0, 0.1, 0]),
    ball('#c8a060', [0.7, 0.9, 0.7], [0, 0.95, 0]),
    glow(ball('#f0e040', [0.34, 0.34, 0.34], [0, 1.85, 0])),
    glow(rock('#d8c818', [0.22, 0.3, 0.1], [0.3, 1, 0.64])),
    ...[0, 1, 2].map((strap) => hoop('#8c2c40', 0.72, 0.09, Math.PI * 2, [0, 1, 0], [0, (strap / 3) * Math.PI, 0])),
  ])

export const serpentsGutLook: Look = {
  theme: {
    surface: 'basalt',
    tiles: { path: '#4a2430', patch: '#582c38', accent: '#c8b414', hill: '#6c3440', rock: '#240a12', crest: '#8c4450', shore: '#6a4c28', bed: '#4a4008', arena: '#341420', arenaPatch: '#461c28' },
    water: { style: 'glowing', deep: '#2a2400', deepGlint: '#fff040', shallow: '#a89c10', foam: '#fff8a0', splash: '#f0e040' },
    large: [ribPillar, swallowedHead, lampStalk],
    small: [eggCluster],
    scenery: [
      scatter(eggCluster, 'open', 0.006, [0.7, 1.2]),
      scatter(sunkenBlade, 'open', 0.004, [0.8, 1.1]),
      scatter(bilePool, 'shore', 0.025, [0.7, 1.2]),
      { ...scatter(gutWall, 'wall', 0.6, [0.9, 1.25]), isAligned: true },
      scatter(ribPillar, 'crag', 0.15, [1, 1.8]),
      scatter(gutWall, 'crag', 0.22, [1.2, 1.8]),
      scatter(() => jaggedPeak('#4a1622', '#2a0c14', '#d4c090'), 'crag', 0.1, [0.7, 1.1]),
      scatter(swallowedHead, 'crag', 0.015, [1.2, 1.8]),
    ],
    backdrop: { kind: 'lava', level: -3, deep: '#16040a', bright: '#5a1424' },
    motes: { hex: '#e8e040', size: 0.3, rise: 0.8, drift: 0.6, ceiling: 7, count: 200 },
    stone: { body: '#6c3440', trim: '#c8b414' },
  },
  atmosphere: {
    road: atmosphere('#1c060c', 34, 76, '#f0d8b0', '#5a4408', 1.6, '#ffe8b0', 1.8),
    arena: atmosphere('#160410', 36, 80, '#e8c8c0', '#6a5408', 1.6, '#fff0a0', 1.8),
  },
  arena: { dress: swallowedShrine, groundBeyondEdge: 0.5 },
  creatures: serpentsGut,
  breakable: { model: bileSac, shard: () => new DodecahedronGeometry(0.38).scale(1, 0.5, 1), shardColours: ['#c8a060', '#8c2c40', '#f0e040', '#e8d8a8'], light: '#f0e040' },
}
