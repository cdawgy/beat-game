import { OctahedronGeometry } from 'three'
import { craterThrone } from '../creatures/models/craterThrone'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { buildProp, cone, gem, glow, rock } from '../world/parts'
import { jaggedPeak } from '../world/peaks'
import { crownMarker, fusedShards, glassCrack, glassSpire, paleFlame, rimRock } from '../world/props/craterThroneProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const glassThrone: Dressing = (map, materials) => {
  const ring = createRing(map)
  const flames = ring({ reach: 0.8, count: 16, southSize: 0.45 })
  return {
    pieces: [
      scatterProp(paleFlame(), materials, flames),
      scatterProp(glassSpire(), materials, ring({ reach: 3, count: 26, from: 0.12, size: 1.5, wobble: 1.4, facesIn: false })),
      scatterProp(rimRock(), materials, ring({ reach: 1, count: 48, y: -2, size: 1.6, wobble: 0.8, facesIn: false, southSize: 0.8 })),
      scatterProp(glassSpire(), materials, [-7, 0, 7].map((x) => ({ x: map.arena.position.x + x, y: 0, z: map.arena.position.z - map.arena.radius - 3, turn: x, size: x ? 2.2 : 3 }))),
    ],
    glows: glowsAt(inward(map, flames, 1.4), 4, '#ffd060'),
  }
}

const starGeode = () =>
  buildProp([
    rock('#38323f', [1, 0.55, 0.95], [0, 0.4, 0]),
    ...[-0.45, 0.45].map((x) => cone('#6c6480', 0.3, 1.1, [x, 1, 0], [0, 0, -x * 1.1], 4)),
    glow(gem('#fff6d0', [0.45, 0.85, 0.45], [0, 1.35, 0])),
    glow(gem('#ffcc40', [0.2, 0.45, 0.2], [0.2, 0.95, 0.55], [0.5, 0, 0])),
  ])

export const craterThroneLook: Look = {
  theme: {
    surface: 'basalt',
    tiles: { path: '#2c2934', patch: '#35313e', accent: '#7c6424', hill: '#48424f', rock: '#121016', crest: '#706a80', shore: '#322e3a', bed: '#282018', arena: '#1a1820', arenaPatch: '#24212c' },
    water: { style: 'lava', deep: '#c8a040', deepGlint: '#ffffe0', shallow: '#1c1820', foam: '#fff0b0', splash: '#fff4c0' },
    large: [glassSpire, crownMarker],
    small: [fusedShards],
    scenery: [
      scatter(glassCrack, 'open', 0.008, [0.8, 1.4]),
      scatter(fusedShards, 'shore', 0.02, [0.6, 1]),
      scatter(rimRock, 'wall', 0.18, [0.8, 1.1]),
      scatter(rimRock, 'crag', 0.3, [0.9, 1.5]),
      scatter(glassSpire, 'crag', 0.14, [0.9, 1.5]),
      scatter(() => jaggedPeak('#2a2632', '#17141c', '#e8d890'), 'crag', 0.2, [0.9, 1.4]),
      scatter(crownMarker, 'crag', 0.015, [1, 1.3]),
    ],
    backdrop: { kind: 'lava', level: -3, deep: '#282008', bright: '#e8d070' },
    motes: { hex: '#fff0b0', size: 0.34, rise: -2.4, drift: 0.7, ceiling: 14, count: 300 },
    stone: { body: '#3c3846', trim: '#ffd860' },
  },
  atmosphere: {
    road: atmosphere('#08070c', 40, 95, '#d8d0f0', '#4c3c14', 1.6, '#fff0c8', 2.1),
    arena: atmosphere('#0a0806', 40, 95, '#e8e0d0', '#6c5418', 1.6, '#fff0c0', 2.2),
  },
  arena: { dress: glassThrone, groundBeyondEdge: 0.5 },
  creatures: craterThrone,
  breakable: { model: starGeode, shard: () => new OctahedronGeometry(0.45).scale(0.6, 1.3, 0.6), shardColours: ['#38323f', '#6c6480', '#fff6d0', '#ffcc40'], light: '#ffe890' },
}
