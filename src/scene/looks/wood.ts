import { DodecahedronGeometry } from 'three'
import { wood } from '../creatures/models/wood'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { ball, buildProp, cone, dome, glow, tube } from '../world/parts'
import { jaggedPeak } from '../world/peaks'
import { grassTuft } from '../world/props/plainsProps'
import { fallenStone, giantMushroom, mossStump, ruinStone, smallMushrooms, thornRoot, twistedTree } from '../world/props/woodProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const moonlitRuins: Dressing = (map, materials) => {
  const ring = createRing(map)
  const circle = ring({ reach: 1.4, count: 18, wobble: 0.6, southSize: 0.5 })
  const caps = ring({ reach: 5, count: 14, from: 0.2, size: 1.4, wobble: 2 })
  return {
    pieces: [
      scatterProp(ruinStone(), materials, circle.filter((_, index) => index % 4 !== 2)),
      scatterProp(fallenStone(), materials, circle.filter((_, index) => index % 4 === 2)),
      scatterProp(giantMushroom('#a848d8'), materials, caps.filter((_, index) => index % 2 === 0)),
      scatterProp(giantMushroom('#20b8b0'), materials, caps.filter((_, index) => index % 2 === 1)),
      scatterProp(twistedTree(), materials, ring({ reach: 9, count: 30, size: 1.3, wobble: 4, facesIn: false })),
    ],
    glows: [...glowsAt(inward(map, circle, 2), 3.5, '#30e0d0'), { x: map.arena.position.x, z: map.arena.position.z, radius: 20, hex: '#5a70d0' }],
  }
}

const bellMushrooms = () =>
  buildProp([
    ball('#1f4a3c', [1, 0.22, 0.95], [0, 0.05, 0]),
    ...([[0, 0, 1.15, 0.86], [0.8, 0.35, 0.65, 0.56], [-0.68, 0.5, 0.5, 0.48], [-0.35, -0.6, 0.75, 0.5]] as const).flatMap(([x, z, height, radius]) => [
      tube('#f3e6c0', radius * 0.26, radius * 0.4, height, [x, height / 2, z], undefined, 7),
      tube('#8a4a10', radius * 1.02, radius * 0.7, 0.12, [x, height, z], undefined, 9),
      dome('#ff8a1e', radius * 1.12, 0.62, [x, height + 0.04, z]),
      glow(tube('#d8741a', radius * 0.62, radius * 0.86, radius * 0.2, [x, height + radius * 0.56, z], undefined, 9)),
      glow(cone('#f0a030', radius * 0.62, radius * 0.72, [x, height + radius * 1.02, z], undefined, 9)),
      ...[0.4, 2.3, 4.4].map((angle) => glow(ball('#fff6b8', [radius * 0.2, radius * 0.13, radius * 0.2], [x + Math.cos(angle) * radius * 0.78, height + radius * 0.46, z + Math.sin(angle) * radius * 0.78]))),
    ]),
  ])

export const woodLook: Look = {
  theme: {
    surface: 'moss',
    tiles: { path: '#1a2a38', patch: '#1a4034', accent: '#3a2e44', hill: '#2a6a58', rock: '#171c30', crest: '#2a4a58', shore: '#38406a', bed: '#4a3c78', arena: '#283052', arenaPatch: '#1c4440' },
    water: { style: 'clear', deep: '#140840', deepGlint: '#d0a0ff', shallow: '#9468f0', foam: '#eee0ff', splash: '#dcc0ff' },
    large: [twistedTree, () => giantMushroom('#a848d8'), () => giantMushroom('#20b8b0')],
    small: [mossStump],
    scenery: [
      scatter(() => smallMushrooms('#c05af0'), 'open', 0.008, [0.7, 1.2]),
      scatter(() => smallMushrooms('#2fd0c8'), 'open', 0.008, [0.7, 1.2]),
      scatter(() => grassTuft('#2f8a70'), 'open', 0.07, [0.6, 1]),
      scatter(() => smallMushrooms('#2fd0c8'), 'shore', 0.07, [0.8, 1.3]),
      scatter(thornRoot, 'wall', 0.22, [0.8, 1.3]),
      scatter(twistedTree, 'crag', 0.3, [0.9, 1.4]),
      scatter(() => giantMushroom('#b050e0'), 'crag', 0.035, [0.8, 1.5]),
      scatter(() => giantMushroom('#24c0b8'), 'crag', 0.035, [0.8, 1.5]),
      scatter(() => jaggedPeak('#2c3456', '#1e2440', '#3a9a7a'), 'crag', 0.2, [0.8, 1.2]),
      scatter(ruinStone, 'wall', 0.008, [0.7, 1]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#0a1428', bright: '#14343c' },
    motes: { hex: '#80fff0', size: 0.34, rise: 0.55, drift: 1.4, ceiling: 8, count: 340 },
    stone: { body: '#58628c', trim: '#3a9a7a' },
  },
  atmosphere: {
    road: atmosphere('#101a38', 36, 80, '#8fa8ff', '#1a3a38', 1.5, '#b8c8ff', 1.7),
    arena: atmosphere('#172448', 40, 92, '#a8c0ff', '#203a40', 1.6, '#d8e4ff', 2.1),
  },
  arena: { dress: moonlitRuins, groundBeyondEdge: 0.5 },
  creatures: wood,
  breakable: { model: bellMushrooms, shard: () => new DodecahedronGeometry(0.36), shardColours: ['#f08a1c', '#ffb53a', '#f3e6c0', '#ffe27a'], light: '#ffc04a' },
}
