import { TetrahedronGeometry } from 'three'
import { burningPalace } from '../creatures/models/burningPalace'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { box, buildProp, cone, gem, glow, tube } from '../world/parts'
import { burningCurtain, bustPlinth, candelabrum, emberHeap, fallenColumn, marbleColumn } from '../world/props/burningPalaceProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const danceFloor: Dressing = (map, materials) => {
  const ring = createRing(map)
  const columns = ring({ reach: 1.6, count: 20, southSize: 0.3 })
  return {
    pieces: [
      scatterProp(marbleColumn(), materials, columns),
      scatterProp(burningCurtain(), materials, ring({ reach: 3.2, count: 20, from: 0.157, size: 1.3 })),
      scatterProp(candelabrum(), materials, ring({ reach: 0.3, count: 16, from: 0.2 })),
    ],
    glows: glowsAt(inward(map, columns, 2), 4, '#ff9a20'),
    windows: [{ x: -12, z: -10 }, { x: 12, z: -10 }, { x: -12, z: 10 }, { x: 12, z: 10 }].map(({ x, z }) => ({ x: map.arena.position.x + x, z: map.arena.position.z + z })),
  }
}

const tallVase = () =>
  buildProp([
    box('#d8a030', [0.9, 0.2, 0.9], [0, 0.1, 0]),
    tube('#2c3468', 0.6, 0.3, 0.9, [0, 0.65, 0], undefined, 8),
    tube('#3c4488', 0.28, 0.6, 0.6, [0, 1.4, 0], undefined, 8),
    tube('#d8a030', 0.4, 0.28, 0.35, [0, 1.85, 0], undefined, 8),
    ...[-0.2, 0.2].map((x) => cone('#e8e0d8', 0.14, 0.7, [x, 2.3, 0], [0, 0, -x * 1.6])),
    glow(gem('#ffb020', [0.16, 0.24, 0.1], [0, 0.8, 0.55])),
  ])

export const burningPalaceLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#8e8884', patch: '#a29c96', accent: '#8c6c4c', hill: '#cfc8c2', rock: '#5c5460', crest: '#e8e2da', shore: '#8a8490', bed: '#5c6478', arena: '#7c7480', arenaPatch: '#98909a' },
    water: { style: 'clear', deep: '#182444', deepGlint: '#ffb850', shallow: '#687ca4', foam: '#f4ecff', splash: '#ffffff' },
    large: [marbleColumn, fallenColumn, burningCurtain],
    small: [candelabrum],
    scenery: [
      scatter(emberHeap, 'open', 0.005, [0.7, 1.1]),
      scatter(candelabrum, 'shore', 0.015, [0.8, 1]),
      scatter(marbleColumn, 'wall', 0.12, [0.8, 1.1]),
      scatter(marbleColumn, 'crag', 0.2, [0.9, 1.2]),
      scatter(burningCurtain, 'crag', 0.12, [0.9, 1.3]),
      scatter(fallenColumn, 'crag', 0.14, [0.9, 1.3]),
      scatter(bustPlinth, 'crag', 0.07, [0.9, 1.2]),
    ],
    backdrop: { kind: 'lava', level: -3, deep: '#3c1004', bright: '#e8801c' },
    motes: { hex: '#ffb040', size: 0.32, rise: 1.8, drift: 1.3, ceiling: 11, count: 320 },
    stone: { body: '#b4aca8', trim: '#d8a030' },
  },
  atmosphere: {
    road: atmosphere('#1c1428', 40, 95, '#d0c8e8', '#7c3c14', 1.3, '#ffd8b0', 1.6),
    arena: atmosphere('#241008', 40, 95, '#d8c0c0', '#a04810', 1.3, '#ffc890', 1.6),
  },
  arena: { dress: danceFloor, groundBeyondEdge: 0.5 },
  creatures: burningPalace,
  breakable: { model: tallVase, shard: () => new TetrahedronGeometry(0.55).scale(1, 1, 0.35), shardColours: ['#2c3468', '#3c4488', '#d8a030', '#e8e0d8'], light: '#ffc040' },
}
