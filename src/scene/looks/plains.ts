import { BoxGeometry } from 'three'
import { createRing, glowsAt, inward, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { box, buildProp, glow, tube } from '../world/parts'
import { boulderStack, jaggedPeak } from '../world/peaks'
import { caveRock, crudeThrone, goldPile, stalagmite, torch } from '../world/props/arenaProps'
import { bankBush, goblinTent, goblinTotem, grassTuft, hayBale, roundTree, wheatTuft, wildflower } from '../world/props/plainsProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const goblinCave: Dressing = (map, materials) => {
  const ring = createRing(map)
  const torches = ring({ reach: 0.8, count: 14, southSize: 0.7 })
  const hoards = ring({ reach: 2.6, count: 9, from: 0.21, size: 1.1 })
  const throne = [{ x: map.arena.position.x + 13, z: map.arena.position.z - map.arena.radius + 1, turn: -0.4, size: 1.15 }]
  return {
    pieces: [
      scatterProp(caveRock(), materials, [
        ...ring({ reach: 3.6, count: 46, size: 1.15, wobble: 1.4, southSize: 0.4, facesIn: false }),
        ...ring({ reach: 8, count: 40, from: 0.1, size: 1.7, wobble: 3, southSize: 0.3, facesIn: false }),
        ...ring({ reach: 14, count: 36, from: 0.05, size: 2.2, wobble: 4, southSize: 0.3, facesIn: false }),
        ...mouthOf(map, 17.5, 1.4),
        ...mouthOf(map, 23, 1.9),
      ]),
      scatterProp(stalagmite(), materials, ring({ reach: 1.2, count: 34, from: 0.07, wobble: 1.6, facesIn: false })),
      scatterProp(torch(), materials, [...torches, ...mouthOf(map, 13.5, 1.2)]),
      scatterProp(goldPile(), materials, hoards),
      scatterProp(crudeThrone(), materials, throne),
    ],
    glows: [
      ...glowsAt(inward(map, torches, 2), 6, '#ff8a20'),
      ...glowsAt(mouthOf(map, 13, 1), 6, '#ff8a20'),
      ...glowsAt(hoards, 3.5, '#ffc030'),
      ...glowsAt(throne, 6, '#ffb030'),
    ],
  }
}

const barrel = () => {
  const staves = 10
  return buildProp([
    tube('#7d4a22', 0.86, 0.66, 0.95, [0, 0.48, 0], undefined, staves),
    tube('#9c6430', 0.66, 0.86, 0.95, [0, 1.43, 0], undefined, staves),
    ...[[0.3, 0.77], [0.95, 0.9], [1.6, 0.77]].map(([height, radius]) => tube('#aebbd0', radius, radius, 0.16, [0, height, 0], undefined, staves)),
    tube('#5a2c12', 0.7, 0.7, 0.08, [0, 1.92, 0], undefined, staves),
    tube('#e2b277', 0.56, 0.56, 0.08, [0, 1.96, 0], undefined, staves),
    box('#8a4a20', [1.05, 0.06, 0.2], [0, 2.02, 0]),
    glow(box('#ffdf8a', [0.16, 0.05, 1], [0, 2.03, 0])),
  ])
}

export const plainsLook: Look = {
  theme: {
    surface: 'grass',
    tiles: { path: '#2c3b17', patch: '#46521c', accent: '#4a3218', hill: '#8a9430', rock: '#54422c', crest: '#8a7450', shore: '#8a7438', bed: '#b09a5c', arena: '#231a15', arenaPatch: '#33251b' },
    water: { style: 'clear', deep: '#06205c', deepGlint: '#7fc4ff', shallow: '#2ab4cc', foam: '#c4eef6', splash: '#d8fbff' },
    large: [roundTree, goblinTent, goblinTotem],
    small: [hayBale],
    scenery: [
      scatter(wheatTuft, 'open', 0.03, [0.7, 1.1]),
      scatter(() => grassTuft('#8a9a34'), 'open', 0.12, [0.6, 1]),
      scatter(() => wildflower('#e8e0a0'), 'open', 0.012, [0.7, 1]),
      scatter(() => wildflower('#8ac8ff'), 'open', 0.008, [0.7, 1]),
      scatter(() => wildflower('#d890e8'), 'open', 0.008, [0.7, 1]),
      scatter(() => wheatTuft(), 'shore', 0.22, [1, 1.5]),
      scatter(bankBush, 'wall', 0.16, [0.8, 1.2]),
      scatter(roundTree, 'wall', 0.14, [0.8, 1.3]),
      scatter(() => jaggedPeak('#6a5438', '#4a3a28', '#c0a878'), 'crag', 0.42, [0.8, 1.35]),
      scatter(() => boulderStack('#7a6444', '#54432e'), 'crag', 0.2, [0.9, 1.3]),
      scatter(roundTree, 'crag', 0.08, [1, 1.5]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#2a3010', bright: '#5a5a1c' },
    motes: { hex: '#ffd870', size: 0.3, rise: 0.25, drift: 1.2, ceiling: 6, count: 220 },
    stone: { body: '#7a5a3a', trim: '#b08a50' },
  },
  atmosphere: {
    road: atmosphere('#6b4526', 40, 92, '#ffd9a0', '#3a4a22', 1.5, '#ffb45a', 2.6),
    arena: atmosphere('#0d0806', 36, 78, '#c8a888', '#2a1c14', 1.2, '#ffa860', 1.5),
  },
  arena: { dress: goblinCave, groundBeyondEdge: 17 },
  breakable: { model: barrel, shard: () => new BoxGeometry(0.34, 1.1, 0.12), shardColours: ['#7d4a22', '#9c6430', '#b9702f', '#aebbd0'], light: '#ffcf70' },
}
