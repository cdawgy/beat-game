import { BoxGeometry } from 'three'
import { drumOfTheDead } from '../creatures/models/drumOfTheDead'
import { createRing, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { box, buildProp, glow, hoop, tube } from '../world/parts'
import { jaggedPeak } from '../world/peaks'
import { battlement, coldBeacon, emberHeap, fallenStones, frozenSpears, greatDrum, watchTower } from '../world/props/drumOfTheDeadProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const gatehouse: Dressing = (map, materials) => {
  const ring = createRing(map)
  return {
    pieces: [
      scatterProp(battlement(), materials, ring({ reach: 2, count: 56, southSize: 0.35 })),
      scatterProp(watchTower(), materials, [...ring({ reach: 4, count: 8, from: 0.4, size: 1.3, southSize: 0.4 }), ...mouthOf(map, 9, 1)]),
      scatterProp(greatDrum(), materials, ring({ reach: 0.6, count: 7, from: 0.45, size: 1.3, southSize: 0.6 })),
      scatterProp(coldBeacon(), materials, ring({ reach: 0.7, count: 7, size: 1.2 })),
    ],
    glows: [],
  }
}

const warBarrel = () =>
  buildProp([
    tube('#8a4a2c', 0.5, 0.62, 0.55, [0, 0.28, 0], undefined, 9),
    tube('#a05a34', 0.62, 0.5, 0.55, [0, 0.82, 0], undefined, 9),
    tube('#e0c8a0', 0.48, 0.48, 0.08, [0, 1.12, 0], undefined, 9),
    hoop('#3a2a24', 0.62, 0.07, Math.PI * 2, [0, 0.55, 0], [Math.PI / 2, 0, 0]),
    hoop('#3a2a24', 0.52, 0.06, Math.PI * 2, [0, 1.06, 0], [Math.PI / 2, 0, 0]),
    glow(box('#d85a10', [0.22, 0.22, 0.06], [0, 0.56, 0.66], [0, 0, Math.PI / 4])),
  ])

export const drumOfTheDeadLook: Look = {
  theme: {
    surface: 'basalt',
    tiles: { path: '#362a2d', patch: '#453639', accent: '#cf3f0f', hill: '#574242', rock: '#1e1518', crest: '#664e51', shore: '#45393c', bed: '#332a3c', arena: '#3f3033', arenaPatch: '#543c3f' },
    water: { style: 'ice', deep: '#08080e', deepGlint: '#4a5a78', shallow: '#3c4458', foam: '#b8c4d8', splash: '#d0dcec' },
    large: [watchTower, greatDrum, coldBeacon],
    small: [fallenStones],
    scenery: [
      scatter(fallenStones, 'open', 0.008, [0.6, 1.1]),
      scatter(frozenSpears, 'open', 0.004, [0.9, 1.2]),
      scatter(emberHeap, 'open', 0.004, [0.8, 1.2]),
      scatter(fallenStones, 'shore', 0.04, [0.7, 1]),
      { ...scatter(battlement, 'wall', 0.75, [0.9, 1.1]), isAligned: true },
      scatter(watchTower, 'crag', 0.03, [0.8, 1.1]),
      scatter(coldBeacon, 'crag', 0.03, [1, 1.3]),
      scatter(() => jaggedPeak('#32262a', '#1e1618', '#6a4a46'), 'crag', 0.3, [0.8, 1.2]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#0a0606', bright: '#1e1212' },
    motes: { hex: '#7a2a08', size: 0.2, rise: 0.8, drift: 1.2, ceiling: 6, count: 50 },
    stone: { body: '#5e4e4a', trim: '#c86028' },
  },
  atmosphere: {
    road: atmosphere('#0e0808', 36, 78, '#b0a0b0', '#3a140c', 1.4, '#ffc090', 1.7),
    arena: atmosphere('#160a08', 38, 86, '#c0a0a0', '#4a180a', 1.5, '#ffb078', 1.9),
  },
  arena: { dress: gatehouse, groundBeyondEdge: 0.5 },
  creatures: drumOfTheDead,
  breakable: { model: warBarrel, shard: () => new BoxGeometry(0.2, 0.62, 0.1), shardColours: ['#8a4a2c', '#a05a34', '#e0c8a0', '#3a2a24'], light: '#ffa050' },
}
