import { TetrahedronGeometry } from 'three'
import { engineHeart } from '../creatures/models/engineHeart'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { box, buildProp, glow, tube } from '../world/parts'
import { jaggedPeak } from '../world/peaks'
import { brokenTooth, engineWall, flatCog, gearStack, greatGear, lightningRod, pistonColumn } from '../world/props/engineHeartProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const lastBar: Dressing = (map, materials) => {
  const ring = createRing(map)
  const pistons = ring({ reach: 2.4, count: 14, southSize: 0.35 })
  const { x, z } = map.arena.position
  return {
    pieces: [
      scatterProp(pistonColumn(), materials, pistons),
      scatterProp(lightningRod(), materials, ring({ reach: 0.7, count: 20, from: 0.14 })),
      scatterProp(greatGear(), materials, [
        { x, z: z - map.arena.radius - 3, size: 1.9 },
        ...[-1, 1].map((side) => ({ x: x + side * (map.arena.radius + 3), z: z - 8, turn: -side * 1.2, size: 1.2 })),
      ]),
    ],
    glows: glowsAt(inward(map, pistons, 2.6), 4, '#a87820'),
  }
}

const boilerDrum = () =>
  buildProp([
    tube('#596072', 0.55, 0.7, 0.3, [0, 0.15, 0], undefined, 8),
    tube('#8890a4', 0.62, 0.62, 1.1, [0, 0.85, 0], undefined, 8),
    tube('#a89060', 0.7, 0.7, 0.16, [0, 1.42, 0], undefined, 8),
    box('#2e3240', [0.3, 0.4, 0.3], [0, 1.68, 0]),
    glow(tube('#f4f8ff', 0.66, 0.66, 0.16, [0, 0.85, 0], undefined, 8)),
    glow(box('#ffc848', [0.16, 0.16, 0.16], [0, 1.96, 0])),
  ])

export const engineHeartLook: Look = {
  theme: {
    surface: 'basalt',
    tiles: { path: '#343844', patch: '#3e4250', accent: '#8a94b0', hill: '#545a6c', rock: '#161822', crest: '#8890a8', shore: '#4a4038', bed: '#3a2c14', arena: '#2c2e3a', arenaPatch: '#383a48' },
    water: { style: 'lava', deep: '#c88410', deepGlint: '#fff4b0', shallow: '#2e2618', foam: '#ffe070', splash: '#fff0a0' },
    large: [gearStack, pistonColumn],
    small: [lightningRod],
    scenery: [
      scatter(flatCog, 'open', 0.006, [0.8, 1.3]),
      scatter(brokenTooth, 'shore', 0.025, [0.7, 1.1]),
      { ...scatter(engineWall, 'wall', 0.45, [0.95, 1.05]), isAligned: true },
      { ...scatter(greatGear, 'crag', 0.045, [0.9, 1.7]), isAligned: true },
      scatter(gearStack, 'crag', 0.07, [1, 1.5]),
      scatter(pistonColumn, 'crag', 0.06, [1, 1.6]),
      scatter(lightningRod, 'crag', 0.04, [1.4, 2.2]),
      scatter(() => jaggedPeak('#484e60', '#282c3a', '#c0c8e0'), 'crag', 0.22, [0.8, 1.3]),
    ],
    backdrop: { kind: 'lava', level: -3, deep: '#3a2404', bright: '#f0c040' },
    motes: { hex: '#f4f8ff', size: 0.28, rise: 2.4, drift: 1.6, ceiling: 11, count: 260 },
    stone: { body: '#50566a', trim: '#f4f8ff' },
  },
  atmosphere: {
    road: atmosphere('#0e1018', 40, 90, '#c0ccf0', '#5a3c10', 1.5, '#f4f8ff', 1.9),
    arena: atmosphere('#12121e', 40, 95, '#c8d0ff', '#684410', 1.6, '#ffffff', 2),
  },
  arena: { dress: lastBar, groundBeyondEdge: 0.5 },
  creatures: engineHeart,
  breakable: { model: boilerDrum, shard: () => new TetrahedronGeometry(0.55).scale(1, 1, 0.35), shardColours: ['#596072', '#8890a4', '#a89060', '#f4f8ff'], light: '#fff0c0' },
}
