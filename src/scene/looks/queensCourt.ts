import { TetrahedronGeometry } from 'three'
import { queensCourt } from '../creatures/models/queensCourt'
import { createRing, glowsAt, inward, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { jaggedPeak } from '../world/peaks'
import { fallenPetals, glassShards, roseBush, thornSpire, thornThrone, thornVines, violetMoon } from '../world/props/courtProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const thornCourt: Dressing = (map, materials) => {
  const ring = createRing(map)
  const thrones = ring({ reach: 1.8, count: 14, southSize: 0.45 })
  const spires = ring({ reach: 5, count: 26, from: 0.12, size: 1.5, wobble: 2, facesIn: false })
  const great = [{ x: map.arena.position.x, z: map.arena.position.z - map.arena.radius - 3, size: 2 }]
  const moon = [{ x: map.arena.position.x + 13, z: map.arena.position.z - map.arena.radius - 6, size: 1.25 }]
  return {
    pieces: [
      scatterProp(thornThrone(), materials, [...thrones, ...great]),
      scatterProp(thornSpire(), materials, [...spires, ...mouthOf(map, 13.5, 1.2)]),
      scatterProp(violetMoon(), materials, moon),
      scatterProp(glassShards(), materials, ring({ reach: 0.5, count: 26, from: 0.2, southSize: 0.7 })),
      scatterProp(thornSpire(), materials, ring({ reach: 10, count: 36, size: 2.2, wobble: 4, facesIn: false })),
    ],
    glows: [...glowsAt(inward(map, thrones, 2), 4, '#6a3ac0'), ...glowsAt(inward(map, great, 6), 9, '#3a8ab0'), ...glowsAt(inward(map, moon, 10), 11, '#7a48d0')],
  }
}

export const queensCourtLook: Look = {
  theme: {
    surface: 'basalt',
    tiles: { path: '#1c1634', patch: '#251d44', accent: '#8a5ad8', hill: '#372a63', rock: '#120e22', crest: '#5f5582', shore: '#2c2452', bed: '#395571', arena: '#18122c', arenaPatch: '#251d44' },
    water: { style: 'glowing', deep: '#080418', deepGlint: '#7de8ff', shallow: '#4a38a8', foam: '#c8f4ff', splash: '#b8ecff' },
    large: [thornThrone, thornSpire, glassShards],
    small: [thornVines],
    scenery: [
      scatter(fallenPetals, 'open', 0.03, [0.7, 1.2]),
      scatter(glassShards, 'shore', 0.05, [0.5, 0.9]),
      scatter(thornVines, 'wall', 0.25, [0.9, 1.4]),
      scatter(thornSpire, 'wall', 0.06, [0.8, 1.1]),
      scatter(() => jaggedPeak('#56448c', '#3c2e68', '#a890e0'), 'crag', 0.4, [0.8, 1.35]),
      scatter(thornSpire, 'crag', 0.16, [1, 1.7]),
      scatter(thornThrone, 'crag', 0.04, [1.1, 1.6]),
      scatter(violetMoon, 'crag', 0.004, [0.9, 1.1]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#0a0816', bright: '#2c2050' },
    motes: { hex: '#d89aff', size: 0.34, rise: 0.9, drift: 1.1, ceiling: 10, count: 340 },
    stone: { body: '#3c2e6a', trim: '#7de8ff' },
  },
  atmosphere: {
    road: atmosphere('#130e28', 38, 88, '#c8b8ff', '#2a2050', 1.7, '#dabdff', 2),
    arena: atmosphere('#110c24', 40, 94, '#c8b8ff', '#2a2050', 1.7, '#dabdff', 2),
  },
  arena: { dress: thornCourt, groundBeyondEdge: 0.5 },
  creatures: queensCourt,
  breakable: { model: roseBush, shard: () => new TetrahedronGeometry(0.45).scale(1, 0.4, 1.2), shardColours: ['#6a4a8c', '#3f8a68', '#f0d0ff', '#b57bff'], light: '#d8b0ff' },
}
