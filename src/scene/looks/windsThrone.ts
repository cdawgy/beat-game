import { OctahedronGeometry } from 'three'
import { windsThrone } from '../creatures/models/windsThrone'
import { atmosphere } from '../world/atmosphere'
import { brokenWall, emptyHall, fallenDrum, iceUrn, leaningTower, nearStars, rooflessColumn, spireTower, tornBanner } from '../world/props/throneProps'
import { scatter } from '../world/themes'
import { windRoadArena } from '../world/windRoadArena'
import type { Look } from './look'

export const windsThroneLook: Look = {
  theme: {
    surface: 'snow',
    tiles: { path: '#47527a', patch: '#515c82', accent: '#636d92', hill: '#6c779e', rock: '#1b1f44', crest: '#838dae', shore: '#4d5880', bed: '#7692c4', arena: '#3d476a', arenaPatch: '#47527a' },
    water: { style: 'ice', deep: '#05061a', deepGlint: '#6ab8ff', shallow: '#46689c', foam: '#6c86b4', splash: '#98b0d8' },
    large: [leaningTower, rooflessColumn],
    small: [tornBanner, fallenDrum],
    scenery: [
      scatter(fallenDrum, 'open', 0.008, [0.55, 0.8]),
      scatter(tornBanner, 'shore', 0.02, [0.8, 1]),
      { ...scatter(brokenWall, 'wall', 0.45, [0.95, 1.1]), isAligned: true },
      scatter(spireTower, 'crag', 0.2, [0.9, 1.4]),
      scatter(leaningTower, 'crag', 0.14, [0.9, 1.3]),
      scatter(rooflessColumn, 'crag', 0.14, [0.8, 1.2]),
      scatter(brokenWall, 'crag', 0.16, [1, 1.5]),
      scatter(nearStars, 'crag', 0.08, [0.8, 1.2]),
    ],
    backdrop: { kind: 'clouds', level: -9, deep: '#0f1125', bright: '#4c5478' },
    motes: { hex: '#e8f4ff', size: 0.12, rise: 0.15, drift: 0.3, ceiling: 12, count: 130 },
    stone: { body: '#494c69', trim: '#e8f4ff' },
  },
  atmosphere: {
    road: atmosphere('#404770', 40, 100, '#d0dcf8', '#606a98', 1.45, '#d2eaff', 1.8),
    arena: atmosphere('#2a3052', 40, 105, '#d0dcf8', '#565f8c', 1.45, '#d2eaff', 1.8),
  },
  arena: { dress: windRoadArena({ edge: brokenWall, wall: brokenWall, post: tornBanner, far: spireTower, drop: brokenWall, landmark: emptyHall }), groundBeyondEdge: 0.5 },
  creatures: windsThrone,
  breakable: { model: iceUrn, shard: () => new OctahedronGeometry(0.45).scale(0.7, 1.1, 0.25), shardColours: ['#5c90c4', '#80b0d8', '#d0a860', '#e8f8ff'], light: '#c8ecff' },
}
