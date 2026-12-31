import { OctahedronGeometry } from 'three'
import { silverLawn } from '../creatures/models/silverLawn'
import { createRing, glowsAt, inward, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { jaggedPeak } from '../world/peaks'
import { champagneTower, hangingBall, lightColumn, mirrorBall, silverReeds, silverShards, silverTopiary, spangles, speakerStack } from '../world/props/silverProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const pinkColumn = lightColumn('#ff8ad8')
const blueColumn = lightColumn('#8ab0ff')

const danceFloor: Dressing = (map, materials) => {
  const ring = createRing(map)
  const columns = ring({ reach: 0.9, count: 16, southSize: 0.6 })
  const speakers = ring({ reach: 3, count: 14, from: 0.22, southSize: 0.4 })
  const balls = ring({ reach: 5, count: 9, from: 0.1, size: 1.4, southSize: 0.3 })
  const great = [{ x: map.arena.position.x, z: map.arena.position.z - map.arena.radius - 2.5, turn: 0, size: 1.15 }]
  return {
    pieces: [
      scatterProp(pinkColumn(), materials, [...columns.filter((_, index) => index % 2 === 0), ...mouthOf(map, 13.5, 1.2)]),
      scatterProp(blueColumn(), materials, columns.filter((_, index) => index % 2 === 1)),
      scatterProp(speakerStack(), materials, speakers),
      scatterProp(mirrorBall(), materials, balls),
      scatterProp(hangingBall(), materials, great),
      scatterProp(silverShards(), materials, ring({ reach: 8.5, count: 40, size: 1.5, wobble: 4, facesIn: false })),
    ],
    glows: glowsAt(inward(map, columns, -3), 3, '#a050a0'),
  }
}

export const silverLawnLook: Look = {
  theme: {
    surface: 'snow',
    tiles: { path: '#2b3050', patch: '#343a62', accent: '#656c9c', hill: '#4a5488', rock: '#1b1d38', crest: '#6e76a8', shore: '#363c66', bed: '#4a5080', arena: '#242745', arenaPatch: '#363b66' },
    water: { style: 'clear', deep: '#0a0c28', deepGlint: '#ffb8ea', shallow: '#6a78c0', foam: '#e8ecff', splash: '#ffffff' },
    large: [mirrorBall, silverTopiary, speakerStack, silverShards],
    small: [pinkColumn, blueColumn],
    scenery: [
      scatter(silverReeds, 'open', 0.04, [0.6, 1]),
      scatter(spangles, 'open', 0.025, [0.8, 1.4]),
      scatter(silverReeds, 'shore', 0.12, [0.9, 1.4]),
      scatter(silverTopiary, 'wall', 0.1, [0.8, 1.2]),
      scatter(mirrorBall, 'wall', 0.035, [0.8, 1.1]),
      scatter(() => jaggedPeak('#565e98', '#3e4474', '#aab4e8'), 'crag', 0.4, [0.8, 1.35]),
      scatter(silverShards, 'crag', 0.14, [0.9, 1.3]),
      scatter(mirrorBall, 'crag', 0.03, [1.2, 1.8]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#101126', bright: '#2e3460' },
    motes: { hex: '#e8ecff', size: 0.24, rise: -0.35, drift: 1.4, ceiling: 9, count: 320 },
    stone: { body: '#4a5282', trim: '#ff8ad8' },
  },
  atmosphere: {
    road: atmosphere('#171a34', 40, 92, '#d8d0ff', '#282c50', 1.5, '#e8ecff', 1.9),
    arena: atmosphere('#141630', 40, 96, '#ffc8ee', '#282c50', 1.5, '#e8ecff', 1.9),
  },
  arena: { dress: danceFloor, groundBeyondEdge: 0.5 },
  creatures: silverLawn,
  breakable: { model: champagneTower, shard: () => new OctahedronGeometry(0.34).scale(0.7, 1.3, 0.35), shardColours: ['#e8ecff', '#a8d0e8', '#ffc870', '#ff8ad8'], light: '#ffd8a0' },
}
