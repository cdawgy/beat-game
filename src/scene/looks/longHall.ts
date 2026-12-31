import { BoxGeometry } from 'three'
import { longHall } from '../creatures/models/longHall'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { box, buildProp, glow, hoop, tube } from '../world/parts'
import { bufferStop, gantry, hallLantern, hallPillar, hallRubble, hallWall, railStretch, spilledCart, tunnelMouth } from '../world/props/longHallProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const lastSiding: Dressing = (map, materials) => {
  const ring = createRing(map)
  const pillars = ring({ reach: 2.4, count: 18, southSize: 0.35 })
  const { x, z } = map.arena.position
  return {
    pieces: [
      scatterProp(hallPillar(), materials, pillars),
      scatterProp(bufferStop(), materials, ring({ reach: 0.9, count: 14, from: 0.2 })),
      scatterProp(tunnelMouth(), materials, [{ x, z: z - map.arena.radius - 1.5, size: 1.2 }]),
      scatterProp(railStretch(), materials, [-13, 13].flatMap((across) => [-10, -6.6, -3.2, 0.2, 3.6, 7, 10.4].map((along) => ({ x: x + across, y: 0.02, z: z + along })))),
    ],
    glows: glowsAt(inward(map, pillars, 2.5), 4, '#c86a14'),
  }
}

const keg = () =>
  buildProp([
    tube('#8a5a34', 0.62, 0.5, 0.7, [0, 0.35, 0], undefined, 8),
    tube('#8a5a34', 0.5, 0.62, 0.7, [0, 1.05, 0], undefined, 8),
    ...[0.2, 0.7, 1.2].map((height) => hoop('#4a4850', height === 0.7 ? 0.65 : 0.57, 0.07, Math.PI * 2, [0, height, 0], [Math.PI / 2, 0, 0])),
    box('#b07a44', [0.8, 0.08, 0.8], [0, 1.43, 0]),
    glow(box('#ff9a2e', [0.3, 0.3, 0.06], [0, 0.75, 0.65])),
  ])

export const longHallLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#4a484e', patch: '#545258', accent: '#3c3a40', hill: '#66636a', rock: '#232228', crest: '#7c7880', shore: '#5c5250', bed: '#48362a', arena: '#3c3a44', arenaPatch: '#48444e' },
    water: { style: 'glowing', deep: '#1c0c04', deepGlint: '#ff9a2e', shallow: '#7a4420', foam: '#ffd098', splash: '#ffb060' },
    large: [hallPillar, spilledCart],
    small: [hallLantern],
    scenery: [
      { ...scatter(railStretch, 'open', 0.012, [1, 1]), isAligned: true },
      scatter(hallRubble, 'open', 0.008, [0.8, 1.2]),
      { ...scatter(hallWall, 'wall', 0.55, [0.95, 1.1]), isAligned: true },
      scatter(hallPillar, 'wall', 0.07, [1.1, 1.3]),
      { ...scatter(gantry, 'crag', 0.03, [1, 1.3]), isAligned: true },
      scatter(hallWall, 'crag', 0.12, [0.9, 1.4]),
      scatter(hallPillar, 'crag', 0.1, [1, 1.6]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#0c0b0f', bright: '#1e1a1c' },
    motes: { hex: '#ffb060', size: 0.24, rise: 0.4, drift: 1.6, ceiling: 6, count: 150 },
    stone: { body: '#6a6870', trim: '#d8862e' },
  },
  atmosphere: {
    road: atmosphere('#141218', 38, 80, '#c8c4d8', '#4a2810', 1.5, '#ffd0a0', 1.7),
    arena: atmosphere('#1a1210', 38, 84, '#d0c0c0', '#5a2e10', 1.6, '#ffc890', 1.8),
  },
  arena: { dress: lastSiding, groundBeyondEdge: 0.5 },
  creatures: longHall,
  breakable: { model: keg, shard: () => new BoxGeometry(0.3, 0.9, 0.14), shardColours: ['#8a5a34', '#b07a44', '#6e4a30', '#4a4850'], light: '#ff9a2e' },
}
