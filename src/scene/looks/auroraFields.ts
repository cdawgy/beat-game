import { OctahedronGeometry } from 'three'
import { auroraFields } from '../creatures/models/auroraFields'
import { atmosphere } from '../world/atmosphere'
import { frostBloom, frostFern, frozenWave, iceRange, iceSpire, iceSteps, mirrorPost, pressureRidge, snowHummock } from '../world/props/auroraProps'
import { scatter } from '../world/themes'
import { windRoadArena } from '../world/windRoadArena'
import type { Look } from './look'

export const auroraFieldsLook: Look = {
  theme: {
    surface: 'snow',
    tiles: { path: '#4c6aa0', patch: '#5672a4', accent: '#528a9e', hill: '#7090bc', rock: '#252a5a', crest: '#8aa4c8', shore: '#526c9e', bed: '#444c8c', arena: '#415a88', arenaPatch: '#4a649a' },
    water: { style: 'ice', deep: '#070a1e', deepGlint: '#7affb0', shallow: '#3c6490', foam: '#66809c', splash: '#8ca0b9' },
    large: [pressureRidge, frozenWave],
    small: [frostFern, iceSteps],
    scenery: [
      scatter(frostFern, 'open', 0.008, [0.45, 0.7]),
      scatter(iceSteps, 'shore', 0.02, [0.7, 1]),
      { ...scatter(snowHummock, 'wall', 0.4, [0.95, 1.15]), isAligned: true },
      scatter(iceSpire, 'crag', 0.3, [0.8, 1.4]),
      scatter(pressureRidge, 'crag', 0.3, [0.9, 1.5]),
      scatter(frozenWave, 'crag', 0.08, [0.9, 1.3]),
    ],
    backdrop: { kind: 'clouds', level: -9, deep: '#141732', bright: '#40587c' },
    motes: { hex: '#7affb0', size: 0.17, rise: 0.35, drift: 0.4, ceiling: 10, count: 170 },
    stone: { body: '#51557b', trim: '#7affb0' },
    sinksAroundCell: 12,
  },
  atmosphere: {
    road: atmosphere('#404e7c', 40, 100, '#a9ffcc', '#584c90', 1.6, '#ecdcff', 2),
    arena: atmosphere('#2c345e', 40, 105, '#a9ffcc', '#504488', 1.6, '#ecdcff', 2),
  },
  arena: { dress: windRoadArena({ edge: pressureRidge, wall: snowHummock, post: mirrorPost, far: iceSpire, drop: pressureRidge, landmark: iceRange }), groundBeyondEdge: 0.5 },
  creatures: auroraFields,
  breakable: { model: frostBloom, shard: () => new OctahedronGeometry(0.45).scale(0.5, 0.25, 1.2), shardColours: ['#a8c4e4', '#c0d4f0', '#ffb040', '#ffe0a0'], light: '#ffc060' },
}
