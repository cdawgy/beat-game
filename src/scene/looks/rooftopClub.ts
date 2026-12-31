import { TetrahedronGeometry } from 'three'
import { rooftopClub } from '../creatures/models/rooftopClub'
import { createRing, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { chimneyStack, deckChair, neonHoarding, neonSign, parapet, roofCat, roofTank, roofTar, skylight, ventCowl } from '../world/props/rooftopProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const terrace: Dressing = (map, materials) => {
  const ring = createRing(map)
  return {
    pieces: [
      scatterProp(parapet(), materials, ring({ reach: 1.6, count: 30, southSize: 0.4 })),
      scatterProp(neonHoarding(), materials, ring({ reach: 4.4, count: 12, from: 0.15, southSize: 0.3 })),
      scatterProp(roofTank(), materials, ring({ reach: 6.2, count: 8, from: 0.45, southSize: 0.3 })),
      scatterProp(ventCowl(), materials, [...ring({ reach: 0.4, count: 14, from: 0.2 }), ...mouthOf(map, 6, 1.5)]),
    ],
    glows: [],
  }
}

export const rooftopClubLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#2a3560', patch: '#323e6c', accent: '#3c5080', hill: '#445088', rock: '#181d3c', crest: '#6470a8', shore: '#303c6a', bed: '#3a5a90', arena: '#252f56', arenaPatch: '#2a3560' },
    water: { style: 'clear', deep: '#080c28', deepGlint: '#7ab8ff', shallow: '#3a6ab0', foam: '#e0f0ff', splash: '#c8e4ff' },
    large: [neonHoarding, chimneyStack, skylight],
    small: [ventCowl, deckChair],
    scenery: [
      scatter(roofTar, 'open', 0.014, [0.8, 1.2]),
      scatter(ventCowl, 'shore', 0.025, [0.7, 0.9]),
      { ...scatter(parapet, 'wall', 0.5, [0.95, 1.15]), isAligned: true },
      scatter(chimneyStack, 'crag', 0.14, [0.8, 1.2]),
      scatter(skylight, 'crag', 0.12, [0.9, 1.2]),
      scatter(roofTank, 'crag', 0.07, [0.8, 1.1]),
      scatter(roofCat, 'crag', 0.07, [0.9, 1.3]),
    ],
    backdrop: { kind: 'clouds', level: -9, deep: '#222c5c', bright: '#5a6cb0' },
    motes: { hex: '#ffdf8a', size: 0.26, rise: 0.3, drift: 1.8, ceiling: 11, count: 240 },
    stone: { body: '#48548c', trim: '#ffdf8a' },
    clearAtCrackedWall: 7,
  },
  atmosphere: {
    road: atmosphere('#232c58', 40, 100, '#c8e0ff', '#445088', 1.8, '#fff0d0', 2.1),
    arena: atmosphere('#1c2348', 40, 105, '#c8e0ff', '#445088', 1.8, '#fff0d0', 2.1),
  },
  arena: { dress: terrace, groundBeyondEdge: 0.5 },
  creatures: rooftopClub,
  breakable: { model: neonSign, shard: () => new TetrahedronGeometry(0.5).scale(1, 1, 0.3), shardColours: ['#ff80d8', '#ffdf8a', '#7ab8ff', '#2a1e50'], light: '#ff90e0' },
}
