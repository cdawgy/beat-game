import { BoxGeometry } from 'three'
import { iceWorks } from '../creatures/models/iceWorks'
import { atmosphere } from '../world/atmosphere'
import { boltHeap, forgeWorks, frozenCrate, frozenHammer, girderStack, pipeRun, stoppedBoiler, sunkCogs, valvePost, workLamp } from '../world/props/iceWorksProps'
import { scatter } from '../world/themes'
import { windRoadArena } from '../world/windRoadArena'
import type { Look } from './look'

export const iceWorksLook: Look = {
  theme: {
    surface: 'snow',
    tiles: { path: '#4a6478', patch: '#537084', accent: '#4c7e8a', hill: '#678494', rock: '#22303f', crest: '#809aaa', shore: '#4c6478', bed: '#35566c', arena: '#3c5264', arenaPatch: '#456072' },
    water: { style: 'ice', deep: '#040c14', deepGlint: '#6affea', shallow: '#46808c', foam: '#6c969c', splash: '#8cb0b3' },
    large: [sunkCogs, stoppedBoiler],
    small: [boltHeap, valvePost],
    scenery: [
      scatter(boltHeap, 'open', 0.012, [0.5, 0.8]),
      scatter(valvePost, 'shore', 0.03, [0.7, 0.95]),
      { ...scatter(pipeRun, 'wall', 0.45, [0.95, 1.1]), isAligned: true },
      scatter(girderStack, 'crag', 0.3, [0.9, 1.5]),
      scatter(sunkCogs, 'crag', 0.14, [0.8, 1.3]),
      scatter(frozenHammer, 'crag', 0.07, [0.9, 1.3]),
      scatter(stoppedBoiler, 'crag', 0.07, [0.9, 1.2]),
    ],
    backdrop: { kind: 'clouds', level: -9, deep: '#131a23', bright: '#44586a' },
    motes: { hex: '#6affea', size: 0.16, rise: 0.4, drift: 0.3, ceiling: 7, count: 140 },
    stone: { body: '#4e5965', trim: '#6affea' },
  },
  atmosphere: {
    road: atmosphere('#3c5060', 40, 100, '#b8f0e8', '#506878', 1.6, '#ffe8ce', 2),
    arena: atmosphere('#2c3c4a', 40, 105, '#a8ece4', '#486070', 1.6, '#ffe8ce', 2),
  },
  arena: { dress: windRoadArena({ edge: girderStack, wall: pipeRun, post: workLamp, far: frozenHammer, drop: girderStack, landmark: forgeWorks }), groundBeyondEdge: 0.5 },
  creatures: iceWorks,
  breakable: { model: frozenCrate, shard: () => new BoxGeometry(0.55, 0.14, 0.3), shardColours: ['#8a5c3c', '#a87848', '#6ca4bc', '#ffb45a'], light: '#ffb45a' },
}
