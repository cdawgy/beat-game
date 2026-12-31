import { BoxGeometry } from 'three'
import { cloudHarbour } from '../creatures/models/cloudHarbour'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { bollard, cargoCrane, cloudBank, dockPiles, hangingLantern, lanternPost, loosePlank, mooredShip, ropeCoil, ropedCargo, silkMast, skiff } from '../world/props/cloudHarbourProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const harbourCloud = () => cloudBank('#dce6f8', '#9cb0d4')

const lastDock: Dressing = (map, materials) => {
  const ring = createRing(map)
  const posts = ring({ reach: 0.8, count: 18, southSize: 0.6 })
  const { x, z } = map.arena.position
  const { radius } = map.arena
  return {
    pieces: [
      scatterProp(lanternPost(), materials, posts),
      scatterProp(dockPiles(), materials, ring({ reach: 0.3, count: 70, size: 1.2, facesIn: false, southSize: 0.9 })),
      scatterProp(harbourCloud(), materials, ring({ reach: 2.5, count: 34, y: -0.8, size: 1.7, wobble: 2.5, facesIn: false, southSize: 0.8 })),
      scatterProp(mooredShip(), materials, [
        { x: x - radius - 5, y: -1, z: z - 6, turn: 0.12, size: 1.2 },
        { x: x + radius + 5, y: -1.5, z: z + 2, turn: Math.PI - 0.18, size: 1.1 },
        { x: x - 4, y: -0.5, z: z - radius - 6, turn: Math.PI / 2, size: 1.3 },
      ]),
    ],
    glows: glowsAt(inward(map, posts, 1.5), 4, '#ffb050'),
  }
}

export const cloudHarbourLook: Look = {
  theme: {
    surface: 'grass',
    tiles: { path: '#52647e', patch: '#647894', accent: '#76564a', hill: '#8496b0', rock: '#38445c', crest: '#7a8aa8', shore: '#a0b2cc', bed: '#6a84ac', arena: '#465a74', arenaPatch: '#66544e' },
    water: { style: 'ice', deep: '#5874a0', deepGlint: '#dce8fc', shallow: '#a8bcdc', foam: '#e8f0fc', splash: '#e8f0fc' },
    large: [silkMast, skiff, cargoCrane],
    small: [bollard],
    scenery: [
      scatter(loosePlank, 'open', 0.014, [0.8, 1.2]),
      scatter(ropeCoil, 'open', 0.008, [0.8, 1.1]),
      scatter(harbourCloud, 'shore', 0.2, [0.8, 1.4]),
      scatter(dockPiles, 'shore', 0.12, [0.9, 1.1]),
      scatter(hangingLantern, 'shore', 0.02, [0.9, 1.1]),
    ],
    backdrop: { kind: 'clouds', level: -8, deep: '#35507e', bright: '#aec2e4' },
    motes: { hex: '#c8dcff', size: 0.3, rise: 0.15, drift: 2, ceiling: 7, count: 200 },
    stone: { body: '#62708c', trim: '#c8a878' },
  },
  atmosphere: {
    road: atmosphere('#6c86b0', 42, 100, '#dce8ff', '#48506c', 1.7, '#e8f0ff', 2.1),
    arena: atmosphere('#546a96', 42, 105, '#d0e0ff', '#404868', 1.6, '#f0ecff', 2.1),
  },
  arena: { dress: lastDock, groundBeyondEdge: 0.5 },
  creatures: cloudHarbour,
  falling: 'thinning',
  breakable: { model: ropedCargo, shard: () => new BoxGeometry(0.3, 1, 0.12), shardColours: ['#9a6c48', '#c49468', '#8a5a3c', '#d8c49c'], light: '#ffc468' },
}
