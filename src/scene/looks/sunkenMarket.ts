import { TetrahedronGeometry } from 'three'
import { sunkenMarket } from '../creatures/models/sunkenMarket'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { ball, buildProp, glow, hoop, tube } from '../world/parts'
import { drownedLamp, lanternPost, marketArch, marketStall, roofTop, spilledWares, weedStair } from '../world/props/sunkenMarketProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const weddingSquare: Dressing = (map, materials) => {
  const ring = createRing(map)
  const arches = ring({ reach: 2.4, count: 10, southSize: 0.4 })
  const lamps = ring({ reach: 0.7, count: 20, from: 0.16, size: 1.1 })
  return {
    pieces: [
      scatterProp(marketArch(), materials, arches),
      scatterProp(lanternPost(), materials, lamps),
      scatterProp(marketStall(), materials, ring({ reach: 6, count: 14, from: 0.3, wobble: 2 })),
      scatterProp(roofTop(), materials, ring({ reach: 11, count: 26, size: 1.3, wobble: 5, facesIn: false })),
    ],
    glows: glowsAt(inward(map, lamps.filter((_, index) => index % 3 === 0), 2), 3.6, '#ffa820'),
    windows: [{ x: -12, z: -10 }, { x: 12, z: -10 }, { x: -12, z: 10 }, { x: 12, z: 10 }].map(({ x, z }) => ({ x: map.arena.position.x + x, z: map.arena.position.z + z })),
  }
}

const oilJar = () =>
  buildProp([
    tube('#a85a20', 0.4, 0.5, 0.2, [0, 0.1, 0], undefined, 8),
    tube('#e89038', 0.8, 0.45, 0.8, [0, 0.6, 0], undefined, 8),
    tube('#ffdc90', 0.84, 0.84, 0.2, [0, 1.08, 0], undefined, 8),
    tube('#e89038', 0.34, 0.8, 0.6, [0, 1.48, 0], undefined, 8),
    tube('#38c8bc', 0.44, 0.34, 0.35, [0, 1.92, 0], undefined, 8),
    glow(ball('#ffd060', [0.32, 0.26, 0.32], [0, 2.2, 0])),
    ...[1, -1].map((side) => hoop('#38c8bc', 0.34, 0.08, Math.PI, [side * 0.5, 1.6, 0], [0, 0, side * -1.2])),
  ])

export const sunkenMarketLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#16343c', patch: '#1c424a', accent: '#7a5a1c', hill: '#2e6a6c', rock: '#0e222a', crest: '#3a827c', shore: '#245058', bed: '#1c6060', arena: '#163844', arenaPatch: '#22484e' },
    water: { style: 'glowing', deep: '#021c22', deepGlint: '#ffc23a', shallow: '#1ca8a0', foam: '#c4fff4', splash: '#90ffe8' },
    large: [marketStall, roofTop, weedStair],
    small: [drownedLamp],
    scenery: [
      scatter(spilledWares, 'open', 0.012, [0.8, 1.2]),
      scatter(drownedLamp, 'shore', 0.05, [0.8, 1.2]),
      scatter(roofTop, 'wall', 0.14, [0.8, 1.1]),
      scatter(lanternPost, 'wall', 0.05, [0.9, 1.1]),
      scatter(roofTop, 'crag', 0.22, [1, 1.5]),
      scatter(weedStair, 'crag', 0.05, [1, 1.4]),
      scatter(marketArch, 'crag', 0.04, [0.9, 1.3]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#04121a', bright: '#10383c' },
    motes: { hex: '#ffcc50', size: 0.34, rise: 0.5, drift: 0.7, ceiling: 7, count: 220 },
    stone: { body: '#3f6a6c', trim: '#d9822c' },
  },
  atmosphere: {
    road: atmosphere('#072028', 36, 78, '#7ee8dc', '#2a2410', 1.5, '#ffd080', 1.5),
    arena: atmosphere('#081826', 36, 80, '#80d0e8', '#302410', 1.5, '#ffc870', 1.7),
  },
  arena: { dress: weddingSquare, groundBeyondEdge: 0.5 },
  creatures: sunkenMarket,
  breakable: { model: oilJar, shard: () => new TetrahedronGeometry(0.62).scale(1, 1, 0.35), shardColours: ['#e89038', '#ffdc90', '#38c8bc', '#a85a20'], light: '#ffc23a' },
}
