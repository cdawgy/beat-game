import { OctahedronGeometry } from 'three'
import { starWorks } from '../creatures/models/starWorks'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { buildProp, gem, glow, hoop, tube } from '../world/parts'
import { jaggedPeak } from '../world/peaks'
import { chainGantry, coolingIngots, foundryWall, furnaceStack, starMould, starShard } from '../world/props/starWorksProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const anvilHall: Dressing = (map, materials) => {
  const ring = createRing(map)
  const furnaces = ring({ reach: 2, count: 12, southSize: 0.4 })
  return {
    pieces: [
      scatterProp(furnaceStack(), materials, furnaces),
      scatterProp(chainGantry(), materials, ring({ reach: 5.5, count: 12, from: 0.26, size: 1.5 })),
      scatterProp(starMould(), materials, ring({ reach: 0.2, count: 18, from: 0.1, size: 0.8 })),
    ],
    glows: glowsAt(inward(map, furnaces, 2.2), 4, '#30a8ff'),
  }
}

const slagCrock = () =>
  buildProp([
    tube('#80482c', 0.7, 0.45, 1.1, [0, 0.55, 0], undefined, 8),
    hoop('#d8905c', 0.66, 0.1, Math.PI * 2, [0, 1.1, 0], [Math.PI / 2, 0, 0]),
    hoop('#54607c', 0.56, 0.08, Math.PI * 2, [0, 0.55, 0], [Math.PI / 2, 0, 0]),
    glow(gem('#60d0ff', [0.35, 0.8, 0.35], [0, 1.4, 0])),
    glow(gem('#d0f4ff', [0.18, 0.45, 0.18], [0.3, 1.3, 0.15], [0, 0, -0.5])),
  ])

export const starWorksLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#222a42', patch: '#2a3450', accent: '#5c3a28', hill: '#46527a', rock: '#141a2c', crest: '#8c5a40', shore: '#2c3a58', bed: '#123458', arena: '#1c2038', arenaPatch: '#262c48' },
    water: { style: 'glowing', deep: '#03102c', deepGlint: '#38b8ff', shallow: '#1c90e8', foam: '#c8f0ff', splash: '#a0e0ff' },
    large: [furnaceStack, chainGantry, starMould],
    small: [starShard],
    scenery: [
      scatter(coolingIngots, 'open', 0.005, [0.8, 1.1]),
      scatter(starShard, 'shore', 0.02, [0.6, 1]),
      scatter(foundryWall, 'wall', 0.4, [0.9, 1.1]),
      scatter(furnaceStack, 'crag', 0.09, [0.9, 1.3]),
      scatter(chainGantry, 'crag', 0.06, [1, 1.3]),
      scatter(() => jaggedPeak('#34406a', '#202848', '#c87844'), 'crag', 0.3, [0.8, 1.2]),
      scatter(starShard, 'crag', 0.07, [1.2, 1.8]),
    ],
    backdrop: { kind: 'lava', level: -3, deep: '#04163c', bright: '#1c7cd0' },
    motes: { hex: '#80d8ff', size: 0.28, rise: 2, drift: 0.9, ceiling: 9, count: 260 },
    stone: { body: '#3c4668', trim: '#d8824a' },
  },
  atmosphere: {
    road: atmosphere('#0a1026', 38, 85, '#90c0ff', '#4a2818', 1.5, '#ffc8a0', 1.8),
    arena: atmosphere('#08102c', 38, 85, '#80c8ff', '#502c1c', 1.6, '#c0e0ff', 1.8),
  },
  arena: { dress: anvilHall, groundBeyondEdge: 0.5 },
  creatures: starWorks,
  breakable: { model: slagCrock, shard: () => new OctahedronGeometry(0.45).scale(0.7, 1.2, 0.7), shardColours: ['#80482c', '#d8905c', '#60d0ff', '#d0f4ff'], light: '#70d0ff' },
}
