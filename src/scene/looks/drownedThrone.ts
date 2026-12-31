import { OctahedronGeometry } from 'three'
import { drownedThrone } from '../creatures/models/drownedThrone'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { box, buildProp, gem, glow, tube } from '../world/parts'
import { jaggedPeak } from '../world/peaks'
import { blackColumn, brokenColumn, fallenCrown, glowWeed, palaceWall, sunkenGold, tideThrone } from '../world/props/drownedThroneProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const throneHall: Dressing = (map, materials) => {
  const ring = createRing(map)
  const columns = ring({ reach: 2.2, count: 18, southSize: 0.35 })
  const throne = { x: map.arena.position.x, y: 0, z: map.arena.position.z - map.arena.radius - 4, turn: 0, size: 1.4 }
  return {
    pieces: [
      scatterProp(blackColumn(), materials, columns),
      scatterProp(tideThrone(), materials, [throne]),
      scatterProp(sunkenGold(), materials, ring({ reach: 0.6, count: 26, from: 0.1, size: 1.3, wobble: 1, facesIn: false })),
      scatterProp(glowWeed(), materials, ring({ reach: 4.5, count: 36, size: 1.5, wobble: 3, facesIn: false })),
      scatterProp(palaceWall(), materials, ring({ reach: 8, count: 40, from: 0.08, size: 1.4 }).filter(({ z }) => z > map.arena.position.z - map.arena.radius)),
    ],
    glows: [...glowsAt(inward(map, columns.filter((_, index) => index % 2 === 0), 2.5), 4, '#80e010'), { x: throne.x, z: throne.z + 5, radius: 9, hex: '#6030d0' }],
    windows: [{ x: -12, z: -10 }, { x: 12, z: -10 }, { x: -12, z: 10 }, { x: 12, z: 10 }].map(({ x, z }) => ({ x: map.arena.position.x + x, z: map.arena.position.z + z })),
  }
}

const tributeChest = () =>
  buildProp([
    box('#342e60', [1.6, 0.9, 1.1], [0, 0.45, 0]),
    tube('#46407a', 0.55, 0.55, 1.6, [0, 0.9, 0], [0, 0, Math.PI / 2], 8),
    ...[-0.55, 0.55].map((x) => tube('#ffd24a', 0.59, 0.59, 0.16, [x, 0.9, 0], [0, 0, Math.PI / 2], 8)),
    ...[-0.55, 0.55].map((x) => box('#ffd24a', [0.16, 0.9, 1.18], [x, 0.45, 0])),
    glow(box('#b4ff30', [1.64, 0.1, 1.14], [0, 0.9, 0])),
    glow(gem('#d0ff70', [0.24, 0.34, 0.2], [0, 0.65, 0.6])),
    glow(gem('#d0ff70', [0.18, 0.3, 0.18], [0, 1.75, 0])),
  ])

export const drownedThroneLook: Look = {
  theme: {
    surface: 'basalt',
    tiles: { path: '#1a1830', patch: '#221e3c', accent: '#8ae018', hill: '#3a3468', rock: '#0c0a18', crest: '#4a4484', shore: '#262a48', bed: '#1c3428', arena: '#181430', arenaPatch: '#221c3e' },
    water: { style: 'glowing', deep: '#050410', deepGlint: '#a8ff2a', shallow: '#3c8c30', foam: '#e4ffb0', splash: '#c4ff70' },
    large: [blackColumn, brokenColumn, palaceWall],
    small: [sunkenGold],
    scenery: [
      scatter(glowWeed, 'open', 0.012, [0.6, 1]),
      scatter(sunkenGold, 'open', 0.004, [0.8, 1.2]),
      scatter(glowWeed, 'shore', 0.09, [0.8, 1.3]),
      { ...scatter(palaceWall, 'wall', 0.35, [0.85, 1.1]), isAligned: true },
      scatter(blackColumn, 'crag', 0.08, [0.9, 1.4]),
      scatter(brokenColumn, 'crag', 0.06, [1, 1.4]),
      scatter(() => jaggedPeak('#24204a', '#141230', '#6a9a30'), 'crag', 0.2, [0.8, 1.2]),
      scatter(fallenCrown, 'crag', 0.012, [0.9, 1.3]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#04030c', bright: '#161236' },
    motes: { hex: '#c4ff50', size: 0.36, rise: 0.7, drift: 0.8, ceiling: 8, count: 260 },
    stone: { body: '#35315a', trim: '#c89a30' },
  },
  atmosphere: {
    road: atmosphere('#0a0818', 36, 78, '#9a90f0', '#1c3008', 1.6, '#d0ffa0', 1.5),
    arena: atmosphere('#0c0820', 36, 84, '#a890ff', '#243808', 1.6, '#e0ffb0', 1.8),
  },
  arena: { dress: throneHall, groundBeyondEdge: 0.5 },
  creatures: drownedThrone,
  breakable: { model: tributeChest, shard: () => new OctahedronGeometry(0.34), shardColours: ['#ffd24a', '#46407a', '#b4ff30', '#fff0a0'], light: '#b4ff30' },
}
