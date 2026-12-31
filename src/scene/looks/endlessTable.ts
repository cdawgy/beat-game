import { DodecahedronGeometry } from 'three'
import { endlessTable } from '../creatures/models/endlessTable'
import { createRing, glowsAt, inward, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { jaggedPeak } from '../world/peaks'
import { creamCake, crumbs, giantPlate, honeyPool, layerCake, saltShaker, standingFork, sugarCubes, tallCandle, teaCup } from '../world/props/tableProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const headOfTheTable: Dressing = (map, materials) => {
  const ring = createRing(map)
  const candles = ring({ reach: 1.2, count: 14, southSize: 0.45 })
  const plates = ring({ reach: 3.8, count: 14, from: 0.22, size: 1.2, facesIn: false })
  const cake = [{ x: map.arena.position.x, z: map.arena.position.z - map.arena.radius - 5, size: 2.4 }]
  return {
    pieces: [
      scatterProp(tallCandle(), materials, [...candles, ...mouthOf(map, 13.5, 1.2)]),
      scatterProp(giantPlate(), materials, plates),
      scatterProp(layerCake(), materials, cake),
      scatterProp(standingFork(), materials, ring({ reach: 6, count: 20, from: 0.06, size: 1.3, wobble: 1 })),
      scatterProp(teaCup(), materials, ring({ reach: 8, count: 18, size: 1.7, wobble: 3, facesIn: false })),
      scatterProp(tallCandle(), materials, ring({ reach: 12, count: 24, size: 1.6, wobble: 4, facesIn: false })),
    ],
    glows: [...glowsAt(inward(map, candles, 2), 5, '#e89030'), ...glowsAt(mouthOf(map, 13, 1), 5, '#e89030'), ...glowsAt(inward(map, cake, 7), 9, '#ff9f6b')],
  }
}

export const endlessTableLook: Look = {
  theme: {
    surface: 'grass',
    tiles: { path: '#4a2f52', patch: '#56365c', accent: '#8a6028', hill: '#6d4470', rock: '#2c1b38', crest: '#8a698d', shore: '#6a4a3c', bed: '#80515a', arena: '#3c2646', arenaPatch: '#4a2f52' },
    water: { style: 'clear', deep: '#3a1c08', deepGlint: '#ffd76a', shallow: '#b07818', foam: '#ffe8a8', splash: '#ffd76a' },
    large: [tallCandle, layerCake, teaCup, standingFork],
    small: [saltShaker, sugarCubes],
    scenery: [
      scatter(crumbs, 'open', 0.035, [0.7, 1.2]),
      scatter(honeyPool, 'open', 0.008, [0.8, 1.4]),
      scatter(honeyPool, 'shore', 0.1, [0.9, 1.4]),
      scatter(giantPlate, 'wall', 0.06, [0.8, 1.1]),
      scatter(tallCandle, 'wall', 0.07, [0.8, 1.2]),
      scatter(sugarCubes, 'wall', 0.18, [1, 1.7]),
      scatter(() => jaggedPeak('#5a3866', '#3c2448', '#d8ccdc'), 'crag', 0.35, [0.8, 1.3]),
      scatter(layerCake, 'crag', 0.07, [1, 1.6]),
      scatter(teaCup, 'crag', 0.07, [1.1, 1.8]),
      scatter(tallCandle, 'crag', 0.05, [1.2, 1.7]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#201228', bright: '#4a2c50' },
    motes: { hex: '#ffd76a', size: 0.28, rise: 0.5, drift: 0.8, ceiling: 7, count: 260 },
    stone: { body: '#6a4870', trim: '#ff9f6b' },
  },
  atmosphere: {
    road: atmosphere('#2a1832', 38, 88, '#ffd0c0', '#3c2646', 1.45, '#ffdfa8', 1.9),
    arena: atmosphere('#22132a', 40, 94, '#ffd0c0', '#3c2646', 1.45, '#ffdfa8', 1.9),
  },
  arena: { dress: headOfTheTable, groundBeyondEdge: 0.5 },
  creatures: endlessTable,
  breakable: { model: creamCake, shard: () => new DodecahedronGeometry(0.34), shardColours: ['#fff4ea', '#d8a464', '#ffd76a', '#ff9f6b'], light: '#ffd76a' },
}
