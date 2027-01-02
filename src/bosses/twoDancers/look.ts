import type { Creature } from '../../scene/creatures/creature'
import { bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { bladeRig, capeRig } from './motion'
import { band, block, eyes, limb, mirror, orb, sheet, spike } from '../../scene/creatures/shapes'

const ivory = '#fff4dc'
const wine = '#b01e50'
const darkWine = '#4a0c28'
const black = '#2a1422'
const gold = '#ffc450'
const steel = '#e8f0ff'

const figure = (coat: string, trim: string) => [
  ...joint('legs', bothSides((side) => [
    limb(mirror(side, [0.28, 1.6, 0]), mirror(side, [0.45, 0.15, side * 0.3]), 0.19, 0.11, black),
    block([0.26, 0.18, 0.55], trim, mirror(side, [0.45, 0.1, side * 0.3 + 0.12])),
  ])),
  part(tube(0.55, 0.3, 1.25, 7), coat, { at: [0, 2.25, 0] }),
  band(0.34, 0.09, gold, [0, 1.7, 0], 1.3),
  ...joint('head', [
    orb(0.4, ivory, [0, 3.25, 0.05]),
    orb(0.36, black, [0, 3.45, -0.18]),
    ...eyes('#ff86a8', 0.15, 3.3, 0.42, 0.12, 3.2),
  ]),
  block([0.16, 0.55, 0.06], gold, [0, 2.4, 0.5], [0, 0, 0], 1.4),
  ...bothSides((side) => [orb(0.24, trim, mirror(side, [0.6, 2.8, 0]))]),
]

const blade = () => [
  ...figure(wine, ivory),
  ...joint('head', [
    part(cone(0.75, 0.22, 9), black, { at: [0, 3.75, 0] }),
    part(tube(0.3, 0.34, 0.3, 9), black, { at: [0, 3.9, 0] }),
    band(0.34, 0.06, gold, [0, 3.82, 0], 1.4),
  ]),
  ...joint('swordArm', [
    limb([0.6, 2.75, 0], [1.3, 2.5, 0.5], 0.15, 0.11, wine),
    orb(0.17, ivory, [1.3, 2.5, 0.5]),
    block([0.14, 0.14, 0.35], black, [1.34, 2.55, 0.68]),
    block([0.55, 0.12, 0.12], gold, [1.34, 2.58, 0.88], [0, 0, 0], 1.4),
  ]),
  ...joint('blade', [spike([1.34, 2.6, 0.9], [1.7, 3.4, 3], 0.2, steel, 1.9)]),
  ...joint('freeArm', [
    limb([-0.6, 2.75, 0], [-1.35, 3.2, -0.2], 0.15, 0.11, wine),
    limb([-1.35, 3.2, -0.2], [-0.8, 4.05, -0.1], 0.11, 0.08, wine),
    orb(0.15, ivory, [-0.8, 4.1, -0.1]),
  ]),
  ...joint('sash', [sheet([[0, 1.7, -0.3], [-0.55, 0.9, -0.8], [0, 0.6, -0.9], [0.55, 0.9, -0.8]], darkWine)]),
]

const cape = () => [
  ...figure(ivory, wine),
  ...joint('skirt', [
    part(cone(1.15, 1.5, 9), wine, { at: [0, 1.35, 0] }),
    band(0.98, 0.1, gold, [0, 0.75, 0], 1.2),
  ]),
  ...joint('head', [orb(0.2, '#ff5c90', [0.3, 3.6, 0], [1, 1, 1], 2)]),
  ...bothSides((side) => joint(sided('arm', side), [
    limb(mirror(side, [0.6, 2.8, 0]), mirror(side, [1.6, 3, 0.35]), 0.15, 0.1, ivory),
    orb(0.15, ivory, mirror(side, [1.6, 3, 0.35])),
  ])),
  ...joint('cape', [
    sheet([[0, 2.9, -0.45], [-1.6, 3, 0.3], [-2.6, 1.2, -0.2], [-1.3, 0.4, -1.2], [0, 1, -1.5], [1.3, 0.4, -1.2], [2.6, 1.2, -0.2], [1.6, 3, 0.3]], darkWine),
    sheet([[0, 2.8, -0.4], [-1.4, 2.8, 0.2], [-1.9, 1.5, -0.1], [0, 1.4, -1.1], [1.9, 1.5, -0.1], [1.4, 2.8, 0.2]], wine, 1.15),
  ]),
]

export const look: Creature = {
  build: blade, gait: { style: 'hop', height: 0.6 }, scale: 1.1, burst: { colour: '#ff86a8', glow: 1.7 }, rig: bladeRig,
  twin: { build: cape, gait: { style: 'hop', height: 0.6 }, scale: 1.1, burst: { colour: '#fff4dc', glow: 1.7 }, rig: capeRig },
}
