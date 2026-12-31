import { TetrahedronGeometry } from 'three'
import { shedSkin } from '../creatures/models/shedSkin'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { buildProp, cone, dome, glow, hoop, tube } from '../world/parts'
import { jaggedPeak } from '../world/peaks'
import { candelabrum, coiledScales, fallenFan, hangingSilk, silkScreen, skinArch, skinPillar } from '../world/props/shedSkinProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const ballroom: Dressing = (map, materials) => {
  const ring = createRing(map)
  const lights = ring({ reach: 0.8, count: 20, southSize: 0.55 })
  return {
    pieces: [
      scatterProp(candelabrum(), materials, lights),
      scatterProp(hangingSilk(), materials, ring({ reach: 2.4, count: 15, from: 0.2, size: 1.2 })),
      scatterProp(skinPillar(), materials, ring({ reach: 4.2, count: 12, southSize: 0.3 })),
    ],
    glows: glowsAt(inward(map, lights, 1.5), 3.5, '#ff7090'),
    windows: [{ x: -10, z: -10 }, { x: 10, z: -10 }, { x: -10, z: 10 }, { x: 10, z: 10 }].map(({ x, z }) => ({ x: map.arena.position.x + x, z: map.arena.position.z + z })),
  }
}

const hatBox = () =>
  buildProp([
    tube('#8c1c42', 0.78, 0.7, 1.1, [0, 0.55, 0], undefined, 10),
    tube('#fff1d8', 0.86, 0.86, 0.24, [0, 1.2, 0], undefined, 10),
    dome('#a8244e', 0.7, 0.55, [0, 1.3, 0]),
    cone('#fff1d8', 0.24, 0.5, [0, 1.9, 0]),
    hoop('#e8b870', 0.82, 0.07, Math.PI * 2, [0, 0.6, 0], [Math.PI / 2, 0, 0]),
    glow(hoop('#ffd8a0', 0.3, 0.05, Math.PI * 2, [0, 0.62, 0.78])),
  ])

export const shedSkinLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#cdb494', patch: '#bca084', accent: '#f4e4cc', hill: '#dcc4a4', rock: '#4a1c2c', crest: '#a86878', shore: '#c8a890', bed: '#6a1c38', arena: '#5a2234', arenaPatch: '#6e2c40' },
    water: { style: 'clear', deep: '#38061a', deepGlint: '#e87090', shallow: '#8c2448', foam: '#ffe8e0', splash: '#ff90a8' },
    large: [skinPillar, silkScreen, coiledScales],
    small: [fallenFan],
    scenery: [
      scatter(fallenFan, 'open', 0.008, [0.8, 1.2]),
      scatter(coiledScales, 'shore', 0.012, [0.7, 1.1]),
      { ...scatter(skinArch, 'wall', 0.16, [0.8, 1.1]), isAligned: true },
      { ...scatter(silkScreen, 'wall', 0.25, [0.9, 1.3]), isAligned: true },
      scatter(hangingSilk, 'crag', 0.07, [0.9, 1.4]),
      scatter(skinPillar, 'crag', 0.1, [0.9, 1.5]),
      scatter(() => jaggedPeak('#e8d4b8', '#b89880', '#a8244e'), 'crag', 0.16, [0.7, 1.1]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#1c0610', bright: '#4a1628' },
    motes: { hex: '#fff0dc', size: 0.34, rise: -0.3, drift: 0.9, ceiling: 7, count: 200 },
    stone: { body: '#c4a484', trim: '#a8244e' },
  },
  atmosphere: {
    road: atmosphere('#240c16', 38, 84, '#fff0e0', '#6a1c38', 1.3, '#ffdcc0', 1.6),
    arena: atmosphere('#1a0612', 36, 82, '#e8c8d8', '#5a1430', 1.35, '#ffc8b0', 1.6),
  },
  arena: { dress: ballroom, groundBeyondEdge: 0.5 },
  creatures: shedSkin,
  breakable: { model: hatBox, shard: () => new TetrahedronGeometry(0.55).scale(1, 0.3, 1), shardColours: ['#8c1c42', '#a8244e', '#fff1d8', '#e8b870'], light: '#ffb8c0' },
}
