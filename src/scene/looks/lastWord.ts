import { TetrahedronGeometry } from 'three'
import { lastWord } from '../creatures/models/lastWord'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { box, buildProp, glow, tube } from '../world/parts'
import { jaggedPeak } from '../world/peaks'
import { bookStack, boxSeat, curtainWall, flyingPages, paperMoon, plasterMask, stageLamp, theatreSeats, tornPage } from '../world/props/lastWordProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const moonlitStage: Dressing = (map, materials) => {
  const ring = createRing(map)
  const boxes = ring({ reach: 3, count: 14, southSize: 0.25 })
  return {
    pieces: [
      scatterProp(boxSeat(), materials, boxes),
      scatterProp(stageLamp(), materials, ring({ reach: 0.5, count: 20, from: 0.16, size: 1.2 })),
      scatterProp(flyingPages(), materials, ring({ reach: 1.5, count: 16, from: 0.4, size: 1.3, wobble: 3 })),
      scatterProp(paperMoon(), materials, [{ x: map.arena.position.x, z: map.arena.position.z - map.arena.radius - 7, size: 1.2 }]),
    ],
    glows: glowsAt(inward(map, boxes, 3.2), 4.5, '#aab4ff'),
  }
}

const hatBox = () =>
  buildProp([
    tube('#f4f1e6', 0.62, 0.62, 0.85, [0, 0.45, 0], undefined, 10),
    tube('#9a1c34', 0.68, 0.68, 0.22, [0, 0.98, 0], undefined, 10),
    box('#3a3450', [0.14, 0.86, 0.05], [-0.24, 0.45, 0.6]),
    box('#3a3450', [0.14, 0.86, 0.05], [0.24, 0.45, 0.6]),
    tube('#2a2244', 0.3, 0.36, 0.5, [0.05, 1.32, 0], [0, 0, 0.18], 8),
    glow(box('#f4f1ff', [0.45, 0.3, 0.04], [0, 1.95, 0], [0.3, 0.6, 0.3])),
  ])

export const lastWordLook: Look = {
  theme: {
    surface: 'snow',
    tiles: { path: '#332e48', patch: '#3e3856', accent: '#8c88a8', hill: '#4c466a', rock: '#201c30', crest: '#d8d4ea', shore: '#4a4466', bed: '#2a2450', arena: '#2c2440', arenaPatch: '#4e1828' },
    water: { style: 'clear', deep: '#0c0a1c', deepGlint: '#c8ccff', shallow: '#343070', foam: '#e8e8ff', splash: '#c8c8ff' },
    large: [theatreSeats, plasterMask],
    small: [stageLamp, bookStack],
    scenery: [
      scatter(tornPage, 'open', 0.022, [0.7, 1.2]),
      scatter(flyingPages, 'open', 0.004, [0.8, 1.2]),
      { ...scatter(curtainWall, 'wall', 0.48, [0.9, 1.15]), isAligned: true },
      scatter(plasterMask, 'crag', 0.025, [1.2, 1.8]),
      scatter(curtainWall, 'crag', 0.1, [1, 1.4]),
      scatter(() => jaggedPeak('#56507a', '#37325a', '#d8d4ea'), 'crag', 0.12, [0.7, 1.1]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#0a0816', bright: '#201c3c' },
    motes: { hex: '#f4f1ff', size: 0.45, rise: 0.6, drift: 1.6, ceiling: 7, count: 150 },
    stone: { body: '#6a648c', trim: '#f4f1ff' },
  },
  atmosphere: {
    road: atmosphere('#121024', 36, 80, '#c8ccff', '#3c1424', 1.5, '#e8ecff', 1.6),
    arena: atmosphere('#161030', 38, 84, '#d0d4ff', '#4a1428', 1.5, '#f4f4ff', 1.8),
  },
  arena: { dress: moonlitStage, groundBeyondEdge: 0.5 },
  creatures: lastWord,
  breakable: { model: hatBox, shard: () => new TetrahedronGeometry(0.7).scale(1, 1.2, 0.12), shardColours: ['#f4f1e6', '#d8d4ea', '#9a1c34', '#ffffff'], light: '#e8e8ff' },
}
