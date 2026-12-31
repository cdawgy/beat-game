import { TetrahedronGeometry } from 'three'
import { wolfPines } from '../creatures/models/wolfPines'
import { atmosphere } from '../world/atmosphere'
import { blackPine, deadfall, frostStump, granite, huntersFence, pineCluster, pineCone, pineWall, snowDrift, warmHut, watchingBush, woodPile } from '../world/props/wolfPinesProps'
import { scatter } from '../world/themes'
import { windRoadArena } from '../world/windRoadArena'
import type { Look } from './look'

export const wolfPinesLook: Look = {
  theme: {
    surface: 'snow',
    tiles: { path: '#56678f', patch: '#61729a', accent: '#697dab', hill: '#7f90ba', rock: '#1c2238', crest: '#9aa8cb', shore: '#5d6e96', bed: '#91929e', arena: '#4a5a7f', arenaPatch: '#56678f' },
    water: { style: 'ice', deep: '#050812', deepGlint: '#a8c8ff', shallow: '#4a729c', foam: '#6c86a0', splash: '#8ca0b3' },
    large: [blackPine, deadfall],
    small: [frostStump, woodPile],
    scenery: [
      scatter(snowDrift, 'open', 0.012, [0.5, 0.8]),
      scatter(watchingBush, 'wall', 0.05, [0.8, 1.1]),
      scatter(pineWall, 'wall', 0.45, [0.9, 1.2]),
      scatter(pineCluster, 'crag', 0.45, [1, 1.5]),
      scatter(blackPine, 'crag', 0.25, [1, 1.5]),
      scatter(granite, 'crag', 0.1, [0.9, 1.4]),
      scatter(watchingBush, 'crag', 0.04, [0.8, 1.1]),
      scatter(frostStump, 'shore', 0.02, [0.7, 1]),
    ],
    backdrop: { kind: 'clouds', level: -9, deep: '#0f131f', bright: '#44506e' },
    motes: { hex: '#a8c8ff', size: 0.15, rise: 0.2, drift: 0.3, ceiling: 8, count: 140 },
    stone: { body: '#494e60', trim: '#a8c8ff' },
  },
  atmosphere: {
    road: atmosphere('#424c6c', 40, 100, '#c6dbff', '#5c6890', 1.6, '#fff1d9', 2),
    arena: atmosphere('#2c344e', 40, 105, '#c6dbff', '#545f88', 1.6, '#fff1d9', 2),
  },
  arena: { dress: windRoadArena({ edge: granite, wall: snowDrift, post: huntersFence, far: pineCluster, drop: granite, landmark: warmHut }), groundBeyondEdge: 0.5 },
  creatures: wolfPines,
  breakable: { model: pineCone, shard: () => new TetrahedronGeometry(0.45).scale(1, 0.4, 0.8), shardColours: ['#94582e', '#b0703c', '#5a3826', '#ffcf80'], light: '#ffcf80' },
}
