import { BoxGeometry } from 'three'
import { toyVault } from '../creatures/models/toyVault'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { box, buildProp, glow, tube } from '../world/parts'
import { blockTower, blockWall, coinStack, crystalScreen, keyPost, looseBricks, spinningTop } from '../world/props/toyVaultProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const topShelf: Dressing = (map, materials) => {
  const ring = createRing(map)
  const towers = ring({ reach: 2.4, count: 16, southSize: 0.35, facesIn: false })
  const { x, z } = map.arena.position
  return {
    pieces: [
      scatterProp(blockTower(), materials, towers),
      scatterProp(coinStack(), materials, ring({ reach: 0.8, count: 20, from: 0.16 })),
      scatterProp(crystalScreen(), materials, [-9, 0, 9].map((across) => ({ x: x + across, z: z - map.arena.radius - 1.5 + Math.abs(across) * 0.3, turn: -across / 30, size: across ? 1.3 : 2 }))),
      scatterProp(keyPost(), materials, ring({ reach: 1.6, count: 6, from: 0.5, size: 1.2 })),
    ],
    glows: glowsAt(inward(map, towers, 2.5), 3.5, '#1c4ac0'),
  }
}

const giftBox = () =>
  buildProp([
    box('#8a48d8', [1.3, 1.2, 1.3], [0, 0.6, 0]),
    box('#a866f0', [1.45, 0.32, 1.45], [0, 1.33, 0]),
    box('#f4c830', [0.3, 1.22, 1.36], [0, 0.61, 0]),
    box('#f4c830', [1.36, 1.22, 0.3], [0, 0.61, 0]),
    ...[-0.32, 0.32].map((x) => box('#f4c830', [0.5, 0.26, 0.3], [x, 1.65, 0], [0, 0, x])),
    glow(tube('#6ae8ff', 0.18, 0.18, 0.2, [0, 1.66, 0])),
  ])

export const toyVaultLook: Look = {
  theme: {
    surface: 'basalt',
    tiles: { path: '#1a1e34', patch: '#222844', accent: '#2a58c0', hill: '#2c3460', rock: '#0a0c18', crest: '#3a4890', shore: '#282e52', bed: '#141a38', arena: '#161a30', arenaPatch: '#20264a' },
    water: { style: 'glowing', deep: '#02030c', deepGlint: '#3a7cff', shallow: '#1c3c90', foam: '#8ac0ff', splash: '#6ae8ff' },
    large: [blockTower, crystalScreen],
    small: [coinStack],
    scenery: [
      scatter(looseBricks, 'open', 0.008, [0.8, 1.2]),
      { ...scatter(blockWall, 'wall', 0.6, [0.95, 1.05]), isAligned: true },
      scatter(keyPost, 'wall', 0.04, [1, 1.3]),
      { ...scatter(blockTower, 'crag', 0.12, [0.9, 1.5]), isAligned: true },
      scatter(spinningTop, 'crag', 0.05, [1, 1.6]),
      { ...scatter(crystalScreen, 'crag', 0.04, [1, 1.5]), isAligned: true },
      { ...scatter(blockWall, 'crag', 0.14, [0.8, 1.3]), isAligned: true },
    ],
    backdrop: { kind: 'clouds', level: -6, deep: '#000004', bright: '#10163c' },
    motes: { hex: '#ffd83a', size: 0.24, rise: 0.5, drift: 0.4, ceiling: 7, count: 120 },
    stone: { body: '#3a4478', trim: '#ffd83a' },
  },
  atmosphere: {
    road: atmosphere('#03040e', 40, 82, '#c0d0ff', '#241a50', 1.5, '#e8f0ff', 1.7),
    arena: atmosphere('#04030c', 40, 86, '#c8c8ff', '#2a1850', 1.6, '#f0f0ff', 1.8),
  },
  arena: { dress: topShelf, groundBeyondEdge: 0.5 },
  creatures: toyVault,
  breakable: { model: giftBox, shard: () => new BoxGeometry(0.42, 0.42, 0.42), shardColours: ['#8a48d8', '#a866f0', '#f4c830', '#6ae8ff'], light: '#6ae8ff' },
}
