import { TetrahedronGeometry } from 'three'
import { bellHollow } from '../creatures/models/bellHollow'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { box, buildProp, glow, tube } from '../world/parts'
import { boulderStack } from '../world/peaks'
import { belfryArch, hangingBell, lantern, quarryBlocks, rockFace, ropePost, rubble } from '../world/props/bellHollowProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const belfry: Dressing = (map, materials) => {
  const ring = createRing(map)
  const arches = ring({ reach: 2.6, count: 11 })
  return {
    pieces: [
      scatterProp(belfryArch(), materials, arches),
      scatterProp(rockFace(), materials, ring({ reach: 4.4, count: 30, size: 1.7, wobble: 1 })),
      scatterProp(lantern(), materials, ring({ reach: 0.7, count: 14, from: 0.22, size: 1.4 })),
    ],
    glows: glowsAt(inward(map, arches, 2.6), 4, '#ff9a3c'),
  }
}

const barrel = () =>
  buildProp([
    tube('#a06c40', 0.5, 0.44, 0.55, [0, 0.28, 0], undefined, 8),
    tube('#b47c4a', 0.6, 0.6, 0.45, [0, 0.78, 0], undefined, 8),
    tube('#a06c40', 0.44, 0.52, 0.55, [0, 1.28, 0], undefined, 8),
    tube('#3c4458', 0.62, 0.62, 0.1, [0, 0.56, 0], undefined, 8),
    tube('#3c4458', 0.62, 0.62, 0.1, [0, 1.0, 0], undefined, 8),
    glow(box('#ff9a3c', [0.3, 0.3, 0.05], [0, 0.78, 0.6], [0, 0, Math.PI / 4])),
  ])

export const bellHollowLook: Look = {
  theme: {
    surface: 'basalt',
    tiles: { path: '#3a4254', patch: '#465064', accent: '#ff8a24', hill: '#5a6478', rock: '#2a303e', crest: '#8a96ac', shore: '#6a5848', bed: '#2c4450', arena: '#32384a', arenaPatch: '#3e465a' },
    water: { style: 'clear', deep: '#05080f', deepGlint: '#56708c', shallow: '#2c4c58', foam: '#a8c4d0', splash: '#90b0c0' },
    large: [hangingBell, quarryBlocks],
    small: [lantern, ropePost],
    scenery: [
      scatter(rubble, 'open', 0.02, [0.7, 1.3]),
      scatter(ropePost, 'shore', 0.05, [0.8, 1.1]),
      { ...scatter(rockFace, 'wall', 0.5, [0.85, 1.2]), isAligned: true },
      scatter(quarryBlocks, 'crag', 0.08, [0.9, 1.4]),
      scatter(hangingBell, 'crag', 0.025, [1, 1.4]),
      scatter(() => boulderStack('#66728a', '#3c4458'), 'crag', 0.18, [0.9, 1.3]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#06080d', bright: '#161c28' },
    motes: { hex: '#ffb060', size: 0.22, rise: 0.5, drift: 0.6, ceiling: 6, count: 110 },
    stone: { body: '#66728a', trim: '#ff9a3c' },
  },
  atmosphere: {
    road: atmosphere('#141a28', 36, 78, '#b8c8e8', '#4a3020', 1.5, '#ffc080', 1.6),
    arena: atmosphere('#1a1420', 36, 80, '#c0b8d8', '#5a3418', 1.5, '#ffb060', 1.8),
  },
  arena: { dress: belfry, groundBeyondEdge: 0.5 },
  creatures: bellHollow,
  breakable: { model: barrel, shard: () => new TetrahedronGeometry(0.66).scale(0.4, 1.4, 0.3), shardColours: ['#a06c40', '#b47c4a', '#8a5a34', '#3c4458'], light: '#ffb060' },
}
