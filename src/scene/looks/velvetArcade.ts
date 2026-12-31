import { CylinderGeometry } from 'three'
import { velvetArcade } from '../creatures/models/velvetArcade'
import { createRing, mouthOf, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { baizeFront, armchair, cardStair, cardTower, chipStacks, deckRoof, neonSuit, ropePost, showFront, strewnCards } from '../world/props/arcadeProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const cardRoom: Dressing = (map, materials) => {
  const ring = createRing(map)
  return {
    pieces: [
      scatterProp(baizeFront(), materials, ring({ reach: 2, count: 30, southSize: 0.4 })),
      scatterProp(showFront(), materials, ring({ reach: 5.2, count: 14, from: 0.1, southSize: 0.3 })),
      scatterProp(neonSuit(), materials, ring({ reach: 4, count: 10, from: 0.33, size: 1.2 })),
      scatterProp(ropePost(), materials, [...ring({ reach: 0.5, count: 22, from: 0.2 }), ...mouthOf(map, 6, 1.4)]),
    ],
    glows: [],
  }
}

export const velvetArcadeLook: Look = {
  theme: {
    surface: 'tomb',
    tiles: { path: '#1f4a44', patch: '#25564d', accent: '#3a5a58', hill: '#2f6b5e', rock: '#2a1c3e', crest: '#54407a', shore: '#24504c', bed: '#3a5a78', arena: '#1c403e', arenaPatch: '#1f4a44' },
    water: { style: 'clear', deep: '#120a2a', deepGlint: '#ff86d0', shallow: '#4a4a98', foam: '#ffd8f4', splash: '#ffb8e4' },
    large: [showFront, cardStair],
    small: [armchair, ropePost],
    scenery: [
      scatter(strewnCards, 'open', 0.014, [0.8, 1.2]),
      scatter(ropePost, 'shore', 0.025, [0.8, 1]),
      { ...scatter(baizeFront, 'wall', 0.5, [0.95, 1.15]), isAligned: true },
      scatter(deckRoof, 'crag', 0.3, [0.9, 1.3]),
      scatter(cardTower, 'crag', 0.08, [0.9, 1.3]),
      scatter(neonSuit, 'crag', 0.05, [0.9, 1.3]),
      scatter(showFront, 'crag', 0.04, [0.8, 1.1]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#171028', bright: '#3a2a60' },
    motes: { hex: '#ffd76a', size: 0.28, rise: 0.4, drift: 0.9, ceiling: 7, count: 200 },
    stone: { body: '#4a3466', trim: '#ffd76a' },
  },
  atmosphere: {
    road: atmosphere('#2a1c3e', 40, 95, '#d8ccff', '#2f6b5e', 1.7, '#ffe8c0', 2.1),
    arena: atmosphere('#201534', 40, 100, '#d8ccff', '#2f6b5e', 1.7, '#ffe8c0', 2.1),
  },
  arena: { dress: cardRoom, groundBeyondEdge: 0.5 },
  creatures: velvetArcade,
  breakable: { model: chipStacks, shard: () => new CylinderGeometry(0.34, 0.34, 0.12, 8), shardColours: ['#ff86d0', '#ffd76a', '#48c8b0', '#e8e0cc'], light: '#ffd76a' },
}
