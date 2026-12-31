import { DodecahedronGeometry } from 'three'
import { lanternMarket } from '../creatures/models/lanternMarket'
import { createRing, glowsAt, inward, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { jaggedPeak } from '../world/peaks'
import { bunting, cratePile, crateStack, greatCauldron, lanternPost, lanternString, marketGate, marketStall, paperLantern, steamPot } from '../world/props/lanternProps'
import { grassTuft } from '../world/props/plainsProps'
import { smallMushrooms } from '../world/props/woodProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const goldStall = marketStall('#e8922a')
const tealStall = marketStall('#2fa88a')
const violetStall = marketStall('#8a5ac0')

const barkersPitch: Dressing = (map, materials) => {
  const ring = createRing(map)
  const stalls = ring({ reach: 2.2, count: 15, southSize: 0.45 })
  const posts = ring({ reach: 0.6, count: 18, from: 0.17, southSize: 0.6 })
  const stage = [{ x: map.arena.position.x, z: map.arena.position.z - map.arena.radius - 3, size: 1.6 }]
  return {
    pieces: [
      ...[goldStall, tealStall, violetStall].map((stall, which) => scatterProp(stall(), materials, stalls.filter((_, index) => index % 3 === which))),
      scatterProp(lanternPost(), materials, [...posts, ...mouthOf(map, 13.5, 1.2)]),
      scatterProp(lanternString(), materials, ring({ reach: 5.5, count: 26, size: 1.4, wobble: 1.5 })),
      scatterProp(marketGate(), materials, stage),
      scatterProp(crateStack(), materials, ring({ reach: 3.8, count: 24, from: 0.09, wobble: 2, facesIn: false })),
      scatterProp(jaggedPeak('#2a2438', '#1f1a2c', '#3a5a48'), materials, ring({ reach: 11, count: 34, size: 1.6, wobble: 4, facesIn: false })),
    ],
    glows: [...glowsAt(inward(map, posts, 1.5), 4.5, '#ff9a20'), ...glowsAt(inward(map, stalls, 2.5), 3, '#30c090'), ...glowsAt(inward(map, stage, 4), 8, '#ffb347')],
  }
}

export const lanternMarketLook: Look = {
  theme: {
    surface: 'moss',
    tiles: { path: '#24352f', patch: '#2b4238', accent: '#33604f', hill: '#3a5a48', rock: '#2a2438', crest: '#57486c', shore: '#3a4a40', bed: '#2c5a52', arena: '#2a2c36', arenaPatch: '#27382f' },
    water: { style: 'clear', deep: '#0a1c30', deepGlint: '#ffcf80', shallow: '#2a7a6c', foam: '#c8f4e2', splash: '#d8fff0' },
    large: [goldStall, cratePile, tealStall, greatCauldron, violetStall],
    small: [steamPot, crateStack],
    scenery: [
      scatter(() => grassTuft('#4a7a5c'), 'open', 0.05, [0.5, 0.9]),
      scatter(() => smallMushrooms('#e8a040'), 'open', 0.006, [0.7, 1.1]),
      scatter(lanternPost, 'open', 0.004, [0.8, 1]),
      scatter(bunting, 'shore', 0.05, [0.8, 1]),
      scatter(goldStall, 'wall', 0.06, [0.8, 1.1]),
      scatter(tealStall, 'wall', 0.06, [0.8, 1.1]),
      scatter(lanternString, 'wall', 0.08, [0.8, 1.2]),
      scatter(() => jaggedPeak('#3a3450', '#2a2438', '#57486c'), 'crag', 0.4, [0.8, 1.3]),
      scatter(violetStall, 'crag', 0.05, [0.9, 1.3]),
      scatter(lanternString, 'crag', 0.07, [1, 1.4]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#14121f', bright: '#26382f' },
    motes: { hex: '#ffb347', size: 0.3, rise: 0.45, drift: 0.9, ceiling: 7, count: 260 },
    stone: { body: '#3c3450', trim: '#5fe0b0' },
  },
  atmosphere: {
    road: atmosphere('#152028', 38, 86, '#b4e8d4', '#243a2e', 1.5, '#ffd29a', 1.9),
    arena: atmosphere('#181826', 40, 92, '#b4e8d4', '#2a2c36', 1.5, '#ffd29a', 2),
  },
  arena: { dress: barkersPitch, groundBeyondEdge: 0.5 },
  creatures: lanternMarket,
  breakable: { model: paperLantern, shard: () => new DodecahedronGeometry(0.36).scale(1, 1, 0.3), shardColours: ['#ffc060', '#e8922a', '#f3e2bc', '#5fe0b0'], light: '#ffb347' },
}
