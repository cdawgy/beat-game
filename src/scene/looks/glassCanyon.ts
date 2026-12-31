import { OctahedronGeometry } from 'three'
import { glassCanyon } from '../creatures/models/glassCanyon'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { box, buildProp, cone, gem, glow, tube } from '../world/parts'
import { jaggedPeak } from '../world/peaks'
import { brokenPane, glassFang, glassWall, prismColumn, prismObelisk, rainbowShine, splinterCluster } from '../world/props/glassCanyonProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const prismFloor: Dressing = (map, materials) => {
  const ring = createRing(map)
  const obelisks = ring({ reach: 2.2, count: 12 })
  return {
    pieces: [
      scatterProp(prismObelisk(), materials, obelisks),
      scatterProp(glassFang(), materials, ring({ reach: 2.5, count: 24, from: 0.14, size: 1.1, wobble: 1.5 })),
      scatterProp(rainbowShine(), materials, ring({ reach: -2, count: 12, from: 0.26, size: 1.5 })),
    ],
    glows: obelisks.flatMap((obelisk, index) => glowsAt(inward(map, [obelisk], 2.8), 4, ['#ff9ad0', '#fff09a', '#8affc8', '#9ac8ff'][index % 4])),
  }
}

const bottle = () =>
  buildProp([
    tube('#58b8e8', 0.55, 0.5, 0.95, [0, 0.5, 0], undefined, 6),
    cone('#8ad8f0', 0.56, 0.45, [0, 1.2, 0], undefined, 6),
    tube('#c8f4ff', 0.18, 0.2, 0.55, [0, 1.6, 0], undefined, 6),
    box('#e8fbff', [0.12, 0.7, 0.05], [-0.2, 0.55, 0.47]),
    glow(gem('#fff09a', [0.22, 0.3, 0.22], [0, 2.1, 0])),
  ])

export const glassCanyonLook: Look = {
  theme: {
    surface: 'snow',
    tiles: { path: '#34506c', patch: '#3e5e7c', accent: '#8ab4cc', hill: '#546e96', rock: '#26344e', crest: '#a8d8ec', shore: '#5a7a94', bed: '#2e6a80', arena: '#2e3e66', arenaPatch: '#3c4e7c' },
    water: { style: 'ice', deep: '#0c2440', deepGlint: '#c8f4ff', shallow: '#3a94b4', foam: '#f0fcff', splash: '#c0f0ff' },
    large: [glassFang, prismColumn],
    small: [splinterCluster],
    scenery: [
      scatter(splinterCluster, 'open', 0.01, [0.6, 1]),
      scatter(brokenPane, 'open', 0.012, [0.7, 1.2]),
      scatter(rainbowShine, 'open', 0.006, [0.8, 1.3]),
      { ...scatter(glassWall, 'wall', 0.42, [0.85, 1.25]), isAligned: true },
      scatter(glassFang, 'crag', 0.13, [1, 1.7]),
      scatter(prismColumn, 'crag', 0.04, [1, 1.4]),
      scatter(() => jaggedPeak('#5a82b8', '#34486e', '#c8f4ff'), 'crag', 0.2, [0.8, 1.2]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#0c1a30', bright: '#22406a' },
    motes: { hex: '#e8fcff', size: 0.25, rise: 0.3, drift: 0.5, ceiling: 6, count: 180 },
    stone: { body: '#5a7ab0', trim: '#c8a8ff' },
  },
  atmosphere: {
    road: atmosphere('#14304c', 38, 82, '#d8f4ff', '#38306a', 1.4, '#fff4e0', 1.5),
    arena: atmosphere('#181c44', 38, 82, '#e0d8ff', '#1c4060', 1.4, '#ffe8ff', 1.6),
  },
  arena: { dress: prismFloor, groundBeyondEdge: 0.5 },
  creatures: glassCanyon,
  breakable: { model: bottle, shard: () => new OctahedronGeometry(0.5).scale(0.7, 1.3, 0.25), shardColours: ['#8ad8f0', '#c8f4ff', '#58b8e8', '#f0fcff'], light: '#c0f0ff' },
}
