import { TetrahedronGeometry } from 'three'
import { caldera } from '../creatures/models/caldera'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { ball, buildProp, cone, glow, rock } from '../world/parts'
import { jaggedPeak } from '../world/peaks'
import { basaltColumns, boneArc, dragonSkull, emberRock, obsidianSpikes, ribCage } from '../world/props/calderaProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const burningThrone: Dressing = (map, materials) => {
  const ring = createRing(map)
  const bones = ring({ reach: 1.5, count: 12, southSize: 0.45 })
  return {
    pieces: [
      scatterProp(boneArc(), materials, bones),
      scatterProp(obsidianSpikes(), materials, ring({ reach: 2.4, count: 22, from: 0.15, wobble: 1, facesIn: false })),
      scatterProp(basaltColumns(), materials, ring({ reach: 0.8, count: 56, y: -2.4, size: 1.4, wobble: 0.8, facesIn: false, southSize: 0.8 })),
      scatterProp(dragonSkull(), materials, [{ x: map.arena.position.x - 14, y: 0, z: map.arena.position.z - map.arena.radius + 1, turn: 0.45, size: 1.4 }]),
    ],
    glows: glowsAt(inward(map, bones, 1), 4.5, '#ff8a10'),
  }
}

const lavaPod = () => {
  const plates = 5
  const around = <Made>(create: (angle: number) => Made) => Array.from({ length: plates }, (_, index) => create((index / plates) * Math.PI * 2))
  return buildProp([
    rock('#3a2a34', [1.05, 0.26, 1.05], [0, 0.08, 0]),
    glow(ball('#ffb21e', [0.74, 0.98, 0.74], [0, 0.98, 0])),
    glow(ball('#fff2a0', [0.4, 0.3, 0.4], [0, 1.78, 0])),
    ...around((angle) => {
      const shell = cone('#8d6a78', 0.52, 1.75, [0, 0, 0], undefined, 4)
      shell.geometry.scale(1, 1, 0.42).rotateX(-0.2).translate(0, 0.86, 0.72).rotateY(angle)
      return shell
    }),
    ...around((angle) => {
      const tooth = cone('#c79a86', 0.2, 0.62, [0, 0, 0], undefined, 4)
      tooth.geometry.rotateX(-0.75).translate(0, 1.62, 0.42).rotateY(angle)
      return tooth
    }),
  ])
}

export const calderaLook: Look = {
  theme: {
    surface: 'basalt',
    tiles: { path: '#2a232e', patch: '#382e38', accent: '#d86a0a', hill: '#584a5c', rock: '#1a141e', crest: '#4a3448', shore: '#4a3430', bed: '#3a1c10', arena: '#221a22', arenaPatch: '#30242c' },
    water: { style: 'lava', deep: '#d85a04', deepGlint: '#ffd040', shallow: '#26141a', foam: '#ffb428', splash: '#ffc040' },
    large: [obsidianSpikes, ribCage],
    small: [emberRock],
    scenery: [
      scatter(emberRock, 'shore', 0.03, [0.6, 1]),
      scatter(ribCage, 'open', 0.0012, [1, 1.5]),
      scatter(basaltColumns, 'wall', 0.14, [0.8, 1.1]),
      scatter(obsidianSpikes, 'crag', 0.24, [0.8, 1.5]),
      scatter(basaltColumns, 'crag', 0.12, [1, 1.5]),
      scatter(() => jaggedPeak('#3a2c44', '#241c2c', '#c8781c'), 'crag', 0.3, [0.8, 1.3]),
    ],
    backdrop: { kind: 'lava', level: -3, deep: '#4a1602', bright: '#e8901c' },
    motes: { hex: '#ffa828', size: 0.32, rise: 2.2, drift: 1.2, ceiling: 10, count: 340 },
    stone: { body: '#46384a', trim: '#c89040' },
  },
  atmosphere: {
    road: atmosphere('#1c0b10', 40, 90, '#c8a0b8', '#8a3a10', 1.5, '#ffc090', 1.8),
    arena: atmosphere('#230c0c', 40, 95, '#d0a8b0', '#a04810', 1.6, '#ffc890', 1.9),
  },
  arena: { dress: burningThrone, groundBeyondEdge: 0.5 },
  creatures: caldera,
  breakable: { model: lavaPod, shard: () => new TetrahedronGeometry(0.5), shardColours: ['#8d6a78', '#c79a86', '#ffb21e', '#fff2a0'], light: '#ffb21e' },
}
