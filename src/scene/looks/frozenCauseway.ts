import { TetrahedronGeometry } from 'three'
import { frozenCauseway } from '../creatures/models/frozenCauseway'
import { atmosphere } from '../world/atmosphere'
import { barredMoon, causewayPost, iceFloe, milestone, oldArchPier, seaBuoy, seaRocks, seaWall, snowLantern, wreckedBoat } from '../world/props/causewayProps'
import { scatter } from '../world/themes'
import { windRoadArena } from '../world/windRoadArena'
import type { Look } from './look'

export const frozenCausewayLook: Look = {
  theme: {
    surface: 'snow',
    tiles: { path: '#5a6a9c', patch: '#6472a2', accent: '#76649e', hill: '#7a89b6', rock: '#2a2f5c', crest: '#8e9cc4', shore: '#5a6898', bed: '#3a5a86', arena: '#4a5782', arenaPatch: '#546290' },
    water: { style: 'ice', deep: '#05081a', deepGlint: '#5ae8ff', shallow: '#4c7ca8', foam: '#7090a6', splash: '#8cacbc' },
    large: [wreckedBoat, seaRocks],
    small: [milestone, seaBuoy],
    scenery: [
      scatter(iceFloe, 'shore', 0.06, [0.6, 1]),
      scatter(milestone, 'shore', 0.02, [0.8, 1]),
      { ...scatter(seaWall, 'wall', 0.4, [0.95, 1.1]), isAligned: true },
      scatter(seaRocks, 'crag', 0.4, [0.9, 1.5]),
      scatter(oldArchPier, 'crag', 0.08, [0.8, 1.2]),
      scatter(iceFloe, 'crag', 0.12, [1, 1.6]),
    ],
    backdrop: { kind: 'clouds', level: -9, deep: '#171a33', bright: '#4c5880' },
    motes: { hex: '#ff7ae0', size: 0.18, rise: 0.25, drift: 0.3, ceiling: 9, count: 160 },
    stone: { body: '#55597d', trim: '#ff7ae0' },
  },
  atmosphere: {
    road: atmosphere('#46507e', 40, 100, '#e8b0f0', '#4a5488', 1.6, '#cef0ff', 2),
    arena: atmosphere('#323964', 40, 105, '#e0a8f0', '#424c80', 1.6, '#cef0ff', 2),
  },
  arena: { dress: windRoadArena({ edge: seaRocks, wall: seaWall, post: causewayPost, far: oldArchPier, drop: seaRocks, landmark: barredMoon }), groundBeyondEdge: 0.5 },
  creatures: frozenCauseway,
  breakable: { model: snowLantern, shard: () => new TetrahedronGeometry(0.5).scale(1, 0.7, 1), shardColours: ['#8c9cc4', '#7e90bc', '#ffc070', '#ff7ae0'], light: '#ffc070' },
}
