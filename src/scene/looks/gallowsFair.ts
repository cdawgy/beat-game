import { TetrahedronGeometry } from 'three'
import { gallowsFair } from '../creatures/models/gallowsFair'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { ball, buildProp, cone, glow, tube } from '../world/parts'
import { barrelStack, bigWheel, buntingPoles, fairBooth, lostToys, stripedTent } from '../world/props/gallowsFairProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const theatre: Dressing = (map, materials) => {
  const ring = createRing(map)
  const poles = ring({ reach: 1, count: 14, southSize: 0.5 })
  return {
    pieces: [
      scatterProp(buntingPoles(), materials, poles),
      scatterProp(stripedTent(), materials, ring({ reach: 4, count: 16, from: 0.12, size: 1.2, wobble: 0.8 })),
      scatterProp(bigWheel(), materials, [{ x: map.arena.position.x, y: 0, z: map.arena.position.z - map.arena.radius - 6, turn: 0, size: 1.9 }]),
    ],
    glows: glowsAt(inward(map, poles, 1.6), 3.5, '#ffcc40'),
  }
}

const prizeJar = () =>
  buildProp([
    tube('#6c3470', 0.55, 0.7, 0.4, [0, 0.2, 0], undefined, 8),
    ball('#f0c850', [0.75, 0.85, 0.75], [0, 1.1, 0]),
    tube('#f6e6c0', 0.4, 0.5, 0.3, [0, 1.95, 0], undefined, 8),
    cone('#8a3f8c', 0.55, 0.7, [0, 2.4, 0], undefined, 8),
    glow(ball('#fff0a0', [0.14, 0.14, 0.14], [0, 2.85, 0])),
  ])

export const gallowsFairLook: Look = {
  theme: {
    surface: 'grass',
    tiles: { path: '#5c4a2c', patch: '#4c3450', accent: '#8c6c18', hill: '#6c5830', rock: '#2c1c30', crest: '#705478', shore: '#544060', bed: '#382448', arena: '#38263c', arenaPatch: '#48324c' },
    water: { style: 'clear', deep: '#1a0c2c', deepGlint: '#c890e0', shallow: '#6c4880', foam: '#f0d8f8', splash: '#f4e0ff' },
    large: [stripedTent, fairBooth, bigWheel],
    small: [barrelStack],
    scenery: [
      scatter(lostToys, 'open', 0.008, [0.8, 1.2]),
      scatter(buntingPoles, 'shore', 0.012, [0.8, 1]),
      scatter(fairBooth, 'wall', 0.13, [0.8, 1.1]),
      scatter(stripedTent, 'crag', 0.2, [0.9, 1.4]),
      scatter(barrelStack, 'crag', 0.12, [0.9, 1.2]),
      scatter(buntingPoles, 'crag', 0.07, [1, 1.3]),
      scatter(bigWheel, 'crag', 0.008, [1, 1.3]),
    ],
    backdrop: { kind: 'clouds', level: -9, deep: '#24102c', bright: '#6c4470' },
    motes: { hex: '#ffd860', size: 0.28, rise: -0.6, drift: 1.6, ceiling: 9, count: 220 },
    stone: { body: '#58385c', trim: '#e8b62c' },
  },
  atmosphere: {
    road: atmosphere('#2c1834', 40, 90, '#f0d8b0', '#402050', 1.5, '#ffe8b0', 2),
    arena: atmosphere('#1e1028', 40, 90, '#d8b8e0', '#503010', 1.5, '#ffdc90', 2),
  },
  arena: { dress: theatre, groundBeyondEdge: 0.5 },
  creatures: gallowsFair,
  breakable: { model: prizeJar, shard: () => new TetrahedronGeometry(0.55).scale(1, 1, 0.35), shardColours: ['#f0c850', '#f6e6c0', '#8a3f8c', '#6c3470'], light: '#ffe070' },
}
