import { OctahedronGeometry } from 'three'
import { shatteredMoon } from '../creatures/models/shatteredMoon'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { craterRock, crescentStone, crystalBud, deepStars, driftingShard, dustCrater, gardenTree, moonBlooms, moonShard, moonStone, shardSkirt } from '../world/props/shatteredMoonProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const violetTree = () => gardenTree('#a870f0')
const tealTree = () => gardenTree('#4cc8c0')

const whiteGarden: Dressing = (map, materials) => {
  const ring = createRing(map)
  const trees = ring({ reach: 1.2, count: 20, southSize: 0.6 })
  const crescents = ring({ reach: 4, count: 8, from: 0.4, size: 1.5, southSize: 0.5 })
  return {
    pieces: [
      scatterProp(violetTree(), materials, trees.filter((_, index) => index % 2 === 0)),
      scatterProp(tealTree(), materials, trees.filter((_, index) => index % 2 === 1)),
      scatterProp(crescentStone(), materials, crescents),
      scatterProp(shardSkirt(), materials, ring({ reach: 0.4, count: 50, size: 1.7, facesIn: false, southSize: 0.8 })),
      scatterProp(driftingShard(), materials, ring({ reach: 7, count: 30, from: 0.1, y: -2.5, size: 1.6, wobble: 6, facesIn: false, southSize: 0.8 })),
      scatterProp(deepStars(), materials, ring({ reach: 6, count: 28, facesIn: false, southSize: 1 })),
    ],
    glows: glowsAt(inward(map, trees, 2), 4, '#8a5ce0'),
  }
}

export const shatteredMoonLook: Look = {
  theme: {
    surface: 'snow',
    tiles: { path: '#48426a', patch: '#564e7c', accent: '#807aa6', hill: '#6c6692', rock: '#2a2448', crest: '#6c6494', shore: '#948ebc', bed: '#2a2050', arena: '#332c56', arenaPatch: '#46407a' },
    water: { style: 'clear', deep: '#0a0620', deepGlint: '#e0d8ff', shallow: '#2a1c5c', foam: '#d8ccff', splash: '#f0ecff' },
    large: [moonShard, violetTree, craterRock, tealTree],
    small: [moonStone],
    scenery: [
      scatter(dustCrater, 'open', 0.008, [0.7, 1.5]),
      scatter(() => moonBlooms('#b080ff'), 'open', 0.012, [0.8, 1.2]),
      scatter(() => moonBlooms('#60e0d0'), 'open', 0.012, [0.8, 1.2]),
      scatter(shardSkirt, 'shore', 0.14, [0.8, 1.3]),
      scatter(deepStars, 'shore', 0.1, [0.8, 1.4]),
      scatter(driftingShard, 'shore', 0.006, [0.5, 0.8]),
    ],
    backdrop: { kind: 'clouds', level: -18, deep: '#06031a', bright: '#2e1c60' },
    motes: { hex: '#e8e0ff', size: 0.24, rise: 0.1, drift: 0.5, ceiling: 9, count: 380 },
    stone: { body: '#7a74a0', trim: '#c8b8ff' },
  },
  atmosphere: {
    road: atmosphere('#100a2c', 44, 105, '#e0d8ff', '#4a3080', 1.6, '#f4f0ff', 2),
    arena: atmosphere('#140c34', 44, 108, '#e0d8ff', '#503488', 1.6, '#f4f0ff', 2.1),
  },
  arena: { dress: whiteGarden, groundBeyondEdge: 0.5 },
  creatures: shatteredMoon,
  falling: 'shards',
  breakable: { model: crystalBud, shard: () => new OctahedronGeometry(0.42).scale(0.55, 1.4, 0.55), shardColours: ['#b87cff', '#4fc8c0', '#f4e8ff', '#8a5ce0'], light: '#c090ff' },
}
