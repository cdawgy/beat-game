import { TetrahedronGeometry } from 'three'
import { hedgeMasque } from '../creatures/models/hedgeMasque'
import { createRing, glowsAt, inward, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { jaggedPeak } from '../world/peaks'
import { gravelPatch, gravelUrn, hedgeBlock, hedgeTuft, maskPost, maskedHedge, porcelainGazebo, roseArch, roseUrn, spiralTopiary } from '../world/props/hedgeProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const maskedTower: Dressing = (map, materials) => {
  const ring = createRing(map)
  const wall = ring({ reach: 2.4, count: 30, size: 1.35, southSize: 0.4 })
  const urns = ring({ reach: 0.7, count: 14, from: 0.2, southSize: 0.7 })
  const gazebo = [{ x: map.arena.position.x, z: map.arena.position.z - map.arena.radius - 4, size: 1.3 }]
  return {
    pieces: [
      scatterProp(maskedHedge(), materials, wall.filter((_, index) => index % 3 === 0)),
      scatterProp(hedgeBlock(), materials, wall.filter((_, index) => index % 3 !== 0)),
      scatterProp(gravelUrn(), materials, urns),
      scatterProp(roseArch(), materials, mouthOf(map, 13.5, 1.1)),
      scatterProp(porcelainGazebo(), materials, gazebo),
      scatterProp(spiralTopiary(), materials, ring({ reach: 5.5, count: 26, size: 1.4, wobble: 2 })),
      scatterProp(hedgeBlock(), materials, ring({ reach: 10, count: 44, size: 1.7, wobble: 4, facesIn: false })),
    ],
    glows: [...glowsAt(inward(map, urns, 1.5), 4, '#40a878'), ...glowsAt(inward(map, wall, 3), 3, '#7a50b0'), ...glowsAt(inward(map, gazebo, 5), 9, '#9a70d0')],
  }
}

export const hedgeMasqueLook: Look = {
  theme: {
    surface: 'grass',
    tiles: { path: '#1f3a3a', patch: '#264644', accent: '#6c7a80', hill: '#2c5c50', rock: '#142628', crest: '#3f7462', shore: '#4a5c60', bed: '#515775', arena: '#1a3132', arenaPatch: '#2a4446' },
    water: { style: 'clear', deep: '#08202c', deepGlint: '#c79bff', shallow: '#2a8c84', foam: '#d8ffee', splash: '#e8fff6' },
    large: [spiralTopiary, maskedHedge, hedgeBlock, roseUrn],
    small: [gravelUrn],
    scenery: [
      scatter(hedgeTuft, 'open', 0.06, [0.5, 0.9]),
      scatter(gravelPatch, 'open', 0.02, [0.8, 1.3]),
      scatter(gravelPatch, 'shore', 0.14, [1, 1.4]),
      { ...scatter(hedgeBlock, 'wall', 0.55, [0.75, 0.95]), isAligned: true },
      { ...scatter(maskedHedge, 'wall', 0.12, [0.75, 0.95]), isAligned: true },
      scatter(hedgeBlock, 'crag', 0.3, [1, 1.5]),
      scatter(spiralTopiary, 'crag', 0.08, [1, 1.6]),
      scatter(() => jaggedPeak('#3a7260', '#2a5448', '#6aa88a'), 'crag', 0.25, [0.8, 1.2]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#0c1819', bright: '#1e3c38' },
    motes: { hex: '#9affc8', size: 0.3, rise: 0.3, drift: 1.1, ceiling: 7, count: 250 },
    stone: { body: '#3c5c58', trim: '#c79bff' },
    clearAtCrackedWall: 5,
  },
  atmosphere: {
    road: atmosphere('#102628', 38, 86, '#dbbeff', '#1f3a3a', 1.5, '#d8ffee', 1.9),
    arena: atmosphere('#0e2022', 40, 92, '#dbbeff', '#1f3a3a', 1.5, '#d8ffee', 2),
  },
  arena: { dress: maskedTower, groundBeyondEdge: 0.5 },
  creatures: hedgeMasque,
  breakable: { model: maskPost, shard: () => new TetrahedronGeometry(0.55).scale(1, 1.1, 0.3), shardColours: ['#f0ecfa', '#d8d4e8', '#c79bff', '#9affc8'], light: '#c79bff' },
}
