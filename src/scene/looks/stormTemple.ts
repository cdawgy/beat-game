import { TetrahedronGeometry } from 'three'
import { stormTemple } from '../creatures/models/stormTemple'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { bellFrame, blackPillar, chainedColumn, chainStump, copperStud, copperUrn, floorChain, greatBell, hangingChains, lightningSpire, rainPool, templeUnderside } from '../world/props/stormTempleProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const bellCourt: Dressing = (map, materials) => {
  const ring = createRing(map)
  const columns = ring({ reach: 1.6, count: 18, southSize: 0.45 })
  const { x, z } = map.arena.position
  const { radius } = map.arena
  return {
    pieces: [
      scatterProp(chainedColumn(), materials, columns),
      scatterProp(templeUnderside(), materials, ring({ reach: 0.4, count: 50, size: 1.6, facesIn: false, southSize: 0.8 })),
      scatterProp(hangingChains(), materials, ring({ reach: 0.2, count: 44, from: 0.07, facesIn: false })),
      scatterProp(greatBell(), materials, [
        { x, z: z - radius - 3, size: 1.2 },
        { x: x - radius - 3, z: z - 4, turn: Math.PI / 2 },
        { x: x + radius + 3, z: z - 4, turn: -Math.PI / 2 },
      ]),
    ],
    glows: glowsAt(inward(map, columns, 2.2), 4, '#4a8ae8'),
  }
}

export const stormTempleLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#242a3a', patch: '#2e3446', accent: '#6c3e30', hill: '#424a62', rock: '#12141e', crest: '#2c3244', shore: '#46506a', bed: '#10141f', arena: '#1e2130', arenaPatch: '#3c2e30' },
    water: { style: 'clear', deep: '#080c18', deepGlint: '#6a90c8', shallow: '#1a2438', foam: '#9fc0e8', splash: '#bfe0ff' },
    large: [blackPillar, bellFrame, lightningSpire],
    small: [chainStump],
    scenery: [
      scatter(rainPool, 'open', 0.012, [0.7, 1.3]),
      scatter(floorChain, 'open', 0.01, [0.8, 1.2]),
      scatter(copperStud, 'open', 0.02, [0.8, 1.2]),
      scatter(hangingChains, 'shore', 0.11, [0.8, 1.2]),
      scatter(templeUnderside, 'shore', 0.07, [0.9, 1.3]),
    ],
    backdrop: { kind: 'clouds', level: -12, deep: '#04060c', bright: '#232e48' },
    motes: { hex: '#b4d8ff', size: 0.34, rise: -13, drift: 5, ceiling: 13, count: 900 },
    stone: { body: '#343848', trim: '#c0764a' },
  },
  atmosphere: {
    road: atmosphere('#080a12', 40, 92, '#a8c8ff', '#4a2c20', 1.5, '#c8e0ff', 2.4),
    arena: atmosphere('#0a0c16', 42, 98, '#b0ccff', '#5a3420', 1.6, '#d0e4ff', 2.5),
  },
  arena: { dress: bellCourt, groundBeyondEdge: 0.5 },
  creatures: stormTemple,
  falling: 'struck',
  breakable: { model: copperUrn, shard: () => new TetrahedronGeometry(0.66).scale(1, 1, 0.35), shardColours: ['#e08a54', '#f0a066', '#8a4c34', '#4a9a88'], light: '#9fd0ff' },
}
