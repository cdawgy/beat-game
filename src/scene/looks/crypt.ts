import { TetrahedronGeometry } from 'three'
import { crypt } from '../creatures/models/crypt'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { buildProp, glow, hoop, tube } from '../world/parts'
import { jaggedPeak } from '../world/peaks'
import { boneScatter, brokenArch, cryptWall, floatingCandles, pillar, sarcophagus, tallPillar } from '../world/props/cryptProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const throneHall: Dressing = (map, materials) => {
  const ring = createRing(map)
  const pillars = ring({ reach: 2.2, count: 16, southSize: 0.35 })
  return {
    pieces: [
      scatterProp(tallPillar(), materials, pillars),
      scatterProp(floatingCandles(), materials, ring({ reach: 0.6, count: 24, from: 0.13, size: 1.2 })),
    ],
    glows: glowsAt(inward(map, pillars, 2.5), 4, '#7a3fe0'),
    windows: [{ x: -11, z: -9 }, { x: 11, z: -9 }, { x: -11, z: 9 }, { x: 11, z: 9 }].map(({ x, z }) => ({ x: map.arena.position.x + x, z: map.arena.position.z + z })),
  }
}

const urn = () => {
  const sides = 9
  return buildProp([
    tube('#8a3d24', 0.3, 0.44, 0.22, [0, 0.11, 0], undefined, sides),
    tube('#c8602f', 0.86, 0.34, 0.8, [0, 0.6, 0], undefined, sides),
    tube('#fff0c4', 0.9, 0.9, 0.24, [0, 1.08, 0], undefined, sides),
    tube('#e27a40', 0.36, 0.86, 0.62, [0, 1.48, 0], undefined, sides),
    tube('#ead9ac', 0.38, 0.38, 0.1, [0, 1.8, 0], undefined, sides),
    tube('#c8602f', 0.42, 0.3, 0.32, [0, 1.98, 0], undefined, sides),
    tube('#e58a52', 0.56, 0.44, 0.14, [0, 2.18, 0], undefined, sides),
    glow(tube('#4fe0a8', 0.34, 0.34, 0.05, [0, 2.24, 0], undefined, sides)),
    ...[1, -1].map((side) => hoop('#8f3d20', 0.4, 0.09, Math.PI, [side * 0.52, 1.62, 0], [0, 0, side * -1.15])),
  ])
}

export const cryptLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#222e2c', patch: '#2e3836', accent: '#16443a', hill: '#4a5854', rock: '#1a2224', crest: '#3c4a50', shore: '#38463e', bed: '#2c5c46', arena: '#231f38', arenaPatch: '#2e2848' },
    water: { style: 'glowing', deep: '#01150f', deepGlint: '#2affa0', shallow: '#22e08c', foam: '#baffdc', splash: '#8affc8' },
    large: [pillar, sarcophagus, brokenArch],
    small: [floatingCandles],
    scenery: [
      scatter(boneScatter, 'open', 0.012, [0.8, 1.2]),
      scatter(floatingCandles, 'shore', 0.012, [0.8, 1.2]),
      { ...scatter(cryptWall, 'wall', 0.5, [0.85, 1.2]), isAligned: true },
      scatter(pillar, 'crag', 0.09, [0.9, 1.4]),
      scatter(brokenArch, 'crag', 0.03, [1.1, 1.4]),
      scatter(() => jaggedPeak('#3a484a', '#283234', '#6a5c9a'), 'crag', 0.3, [0.8, 1.2]),
      scatter(sarcophagus, 'crag', 0.05, [0.9, 1.2]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#070e0d', bright: '#14221f' },
    motes: { hex: '#70ffc0', size: 0.4, rise: 0.4, drift: 0.8, ceiling: 5, count: 160 },
    stone: { body: '#4c5c58', trim: '#7a6aa8' },
  },
  atmosphere: {
    road: atmosphere('#07120f', 36, 76, '#7fd8b8', '#24143a', 1.4, '#a890ff', 1.4),
    arena: atmosphere('#0b0816', 36, 80, '#a898e8', '#1a2a28', 1.4, '#c0a0ff', 1.6),
  },
  arena: { dress: throneHall, groundBeyondEdge: 0.5 },
  creatures: crypt,
  breakable: { model: urn, shard: () => new TetrahedronGeometry(0.66).scale(1, 1, 0.35), shardColours: ['#d8683a', '#f08a55', '#ffeec0', '#b4532c'], light: '#8dffcf' },
}
