import { OctahedronGeometry } from 'three'
import { quietWorks } from '../creatures/models/quietWorks'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { buildProp, dome, gem, glow, tube } from '../world/parts'
import { deskLamp, escapement, floorPipe, gaugeTank, pipeStack, tiledWall, washer } from '../world/props/quietWorksProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const regulatingRoom: Dressing = (map, materials) => {
  const ring = createRing(map)
  const lamps = ring({ reach: 0.7, count: 24, size: 1.2 })
  const { x, z } = map.arena.position
  return {
    pieces: [
      scatterProp(deskLamp(), materials, lamps),
      scatterProp(pipeStack(), materials, ring({ reach: 2.8, count: 14, from: 0.2, size: 1.3 })),
      scatterProp(escapement(), materials, [{ x, z: z - map.arena.radius - 2, size: 1.8 }]),
    ],
    glows: glowsAt(inward(map, lamps, 1.2), 2.6, '#3aa884'),
  }
}

const bellJar = () =>
  buildProp([
    tube('#8a7a58', 0.72, 0.8, 0.25, [0, 0.13, 0], undefined, 10),
    tube('#e6e0cc', 0.5, 0.6, 0.85, [0, 0.66, 0], undefined, 10),
    dome('#f4f0e0', 0.52, 0.9, [0, 1.08, 0]),
    tube('#8a7a58', 0.1, 0.1, 0.3, [0, 1.66, 0]),
    glow(tube('#8fffd0', 0.63, 0.63, 0.14, [0, 0.55, 0], undefined, 10)),
    glow(gem('#d8fff0', [0.16, 0.22, 0.16], [0, 1.96, 0])),
  ])

export const quietWorksLook: Look = {
  theme: {
    surface: 'moss',
    tiles: { path: '#7e8c86', patch: '#88968e', accent: '#4e7a6e', hill: '#a2aca2', rock: '#39484a', crest: '#c8ccbc', shore: '#96a096', bed: '#4a6c64', arena: '#66746e', arenaPatch: '#70807a' },
    water: { style: 'clear', deep: '#0c302c', deepGlint: '#8fffd0', shallow: '#4a9c88', foam: '#e8fff4', splash: '#b8ffe4' },
    large: [pipeStack, gaugeTank],
    small: [deskLamp],
    scenery: [
      scatter(washer, 'open', 0.006, [0.8, 1.2]),
      { ...scatter(floorPipe, 'shore', 0.05, [0.9, 1.1]), isAligned: true },
      { ...scatter(tiledWall, 'wall', 0.55, [0.95, 1.05]), isAligned: true },
      scatter(pipeStack, 'crag', 0.1, [0.9, 1.4]),
      scatter(gaugeTank, 'crag', 0.08, [1, 1.5]),
      scatter(escapement, 'crag', 0.02, [1, 1.3]),
      scatter(tiledWall, 'crag', 0.1, [0.8, 1.2]),
    ],
    backdrop: { kind: 'clouds', level: -5, deep: '#1c2a2a', bright: '#4a6460' },
    motes: { hex: '#c8fff0', size: 0.18, rise: 0.25, drift: 0.5, ceiling: 6, count: 110 },
    stone: { body: '#9aa49a', trim: '#8fe8c4' },
  },
  atmosphere: {
    road: atmosphere('#1a2626', 42, 88, '#e0f4ec', '#20403a', 1.35, '#fffbe8', 1.5),
    arena: atmosphere('#141f22', 42, 90, '#d0ece8', '#1c3a3a', 1.45, '#e8fff8', 1.6),
  },
  arena: { dress: regulatingRoom, groundBeyondEdge: 0.5 },
  creatures: quietWorks,
  breakable: { model: bellJar, shard: () => new OctahedronGeometry(0.5).scale(0.5, 1, 0.3), shardColours: ['#e6e0cc', '#f4f0e0', '#8fffd0', '#8a7a58'], light: '#8fffd0' },
}
