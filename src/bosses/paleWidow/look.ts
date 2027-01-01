import type { Creature } from '../../scene/creatures/creature'
import { bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, sheet, spike } from '../../scene/creatures/shapes'

const hull = '#333c66'
const hullDark = '#1e2444'
const planks = '#6a6e9a'
const trim = '#b4c4e8'
const sail = '#aab4da'
const sailShade = '#7c80b0'
const mast = '#2a2c48'
const ghostLight = '#5cfff0'
const lanternGold = '#ffd060'
const veil = '#eef4ff'
const violet = '#8a50d8'

const guns = [-4, -3, -2, -1, 0, 1, 2, 3, 4]

const tornSail = (x: number, bottom: number, top: number, halfWidth: number, colour: string) => {
  const height = top - bottom
  return sheet(
    [
      [x, top - height * 0.3, 0.5],
      [x - halfWidth * 0.85, top, 0.1],
      [x + halfWidth * 0.85, top, 0.1],
      [x + halfWidth, bottom + height * 0.35, 0.4],
      [x + halfWidth * 0.55, bottom + height * 0.5, 0.55],
      [x + halfWidth * 0.7, bottom - 0.1, 0.45],
      [x + halfWidth * 0.15, bottom + height * 0.3, 0.7],
      [x - halfWidth * 0.2, bottom + height * 0.05, 0.6],
      [x - halfWidth * 0.45, bottom + height * 0.45, 0.6],
      [x - halfWidth * 0.95, bottom + height * 0.1, 0.35],
      [x - halfWidth * 0.75, bottom + height * 0.6, 0.35],
      [x - halfWidth * 0.85, top, 0.1],
    ],
    colour,
    1.05,
  )
}

const mastWithSails = (x: number, height: number, halfWidth: number) => [
  limb([x, 2.2, 0], [x, height + 0.8, -0.2], 0.24, 0.13, mast),
  limb([x - halfWidth, height, 0], [x + halfWidth, height, 0], 0.11, 0.11, mast),
  tornSail(x, height - 2.3, height - 0.1, halfWidth * 0.95, sail),
  limb([x - halfWidth * 0.75, height - 2.7, 0.05], [x + halfWidth * 0.75, height - 2.7, 0.05], 0.09, 0.09, mast),
  tornSail(x, 3.2, height - 2.8, halfWidth * 0.7, sailShade),
  sheet([[x, height + 0.75, -0.2], [x - 1.5, height + 0.6, -0.5], [x - 0.8, height + 0.4, -0.45], [x - 1.3, height + 0.15, -0.55], [x, height + 0.3, -0.2]], violet, 1.2),
]

const gun = (place: number) => [
  block([0.75, 0.7, 0.2], trim, [place * 1.05, 1.7, 1.72]),
  limb([place * 1.05, 1.7, 1.4], [place * 1.05, 1.7, 2.55], 0.3, 0.25, hullDark, 1, 6),
  orb(0.2, ghostLight, [place * 1.05, 1.7, 2.55], [1, 1, 0.5], 2.6),
]

const hullPieces = () => [
  part(tube(1.9, 1.15, 10.4, 6), hull, { turn: [0, 0, Math.PI / 2], at: [0, 1.6, 0], stretch: [1, 1, 0.95] }),
  block([10.4, 0.24, 3.1], planks, [0, 2.75, 0]),
  block([10.6, 0.26, 0.24], trim, [0, 2.6, 1.72]),
  block([10.6, 0.26, 0.24], trim, [0, 2.6, -1.72]),
  part(cone(1.7, 3.4, 6), hull, { turn: [0, 0, -Math.PI / 2], at: [6.8, 1.75, 0], stretch: [1, 1, 0.9] }),
  limb([7, 2.6, 0], [10.2, 4.2, 0], 0.2, 0.06, mast),
  block([2.9, 2.2, 3.4], hull, [-5.6, 2.8, 0]),
  block([3.3, 0.3, 3.8], trim, [-5.7, 4, 0]),
  block([1.2, 1.5, 2.8], hullDark, [-7.3, 3.3, 0], [0, 0, 0.3]),
  ...[-1.05, -0.35, 0.35, 1.05].map((z) => block([0.12, 0.5, 0.42], lanternGold, [-7.95, 3.2, z], [0, 0, 0.3], 2.2)),
  ...[-6.3, -5.4].map((x) => block([0.5, 0.6, 0.12], lanternGold, [x, 3, 1.74], [0, 0, 0], 2)),
  limb([0, 0.45, 0], [0, 0.1, 0], 0.5, 0.3, hullDark),
]

const widow = () => [
  part(cone(0.75, 2, 6), veil, { at: [7.3, 3.5, 0], glow: 1.15 }),
  orb(0.42, veil, [7.45, 4.6, 0], [1, 1, 1], 1.3),
  orb(0.3, hullDark, [7.55, 4.55, 0.22]),
  ...[-0.14, 0.14].map((x) => block([0.12, 0.09, 0.08], ghostLight, [7.55 + x, 4.6, 0.52], [0, 0, 0], 3.4)),
  sheet([[7.2, 4.9, -0.1], [5.6, 5.1, -0.4], [6.1, 4.4, -0.3], [5.4, 3.7, -0.5], [6.9, 3.8, -0.2]], veil, 1.1),
]

const paleWidow = () => [
  ...hullPieces(),
  ...guns.flatMap((place, index) => joint(`gun${index}`, gun(place))),
  ...joint('sternMast', mastWithSails(-2.9, 7.4, 2.1)),
  ...joint('mainMast', mastWithSails(1.1, 8.8, 2.5)),
  ...joint('bowMast', mastWithSails(4.7, 6.7, 1.6)),
  ...joint('widow', widow()),
  ...bothSides((side) => [
    limb(mirror(side, [3.2, 2.7, 1.6]), mirror(side, [3.2, 3.7, 1.9]), 0.08, 0.06, mast),
    orb(0.28, lanternGold, mirror(side, [3.2, 3.85, 1.9]), [1, 1.2, 1], 2.4),
  ]),
  ...[-5, -3, -1, 1.5, 3.5, 5.5].map((x, index) => spike([x, 1, (index % 2 ? 1 : -1) * 0.6], [x - 0.9, -0.6 - (index % 3) * 0.2, (index % 2 ? 1 : -1) * 1.1], 0.45, ghostLight, 1.1)),
]

export const look: Creature = { build: paleWidow, gait: { style: 'hover', height: 0.35, elevation: 0.9 }, isGhostly: true, burst: { colour: '#9ff0ff', glow: 1.8 }, rig }
