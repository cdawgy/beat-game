import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, part, tube, type Triple } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, rock, spike } from '../../scene/creatures/shapes'

const coat = '#8490b4'
const coatShade = '#5c6694'
const coatPale = '#949ebe'
const dark = '#2a2f5c'
const pink = '#ff7ae0'
const cyan = '#5ae8ff'

const antler = (side: number) => {
  const run = (points: Triple[], colour: string, radius: number) => points.slice(1).map((to, index) => limb(mirror(side, points[index]), mirror(side, to), radius, radius * 0.85, colour, 1.35))
  return [
    ...run([[0.35, 7.9, 1.55], [1.4, 8.8, 1.2], [2.7, 9.1, 0.6], [3.7, 10.2, -0.1], [3.8, 11.5, -0.7]], pink, 0.24),
    ...run([[1.4, 8.8, 1.2], [1.5, 10.1, 1.7], [2, 11, 2]], cyan, 0.17),
    ...run([[2.7, 9.1, 0.6], [2.5, 10.4, 0.1], [2.6, 11.5, 0.1]], cyan, 0.17),
    ...run([[3.7, 10.2, -0.1], [4.8, 10.8, 0.2]], cyan, 0.15),
    ...run([[2.7, 9.1, 0.6], [3.3, 8.8, -0.9], [3.6, 9.3, -1.9]], pink, 0.15),
  ]
}

const whiteElk = () => [
  rock(1.75, coat, [0, 4.4, -0.7], [0.95, 0.95, 1.35]),
  rock(1.6, coatPale, [0, 4.75, 0.75], [1.05, 1.1, 0.95]),
  rock(1.2, coatShade, [0, 4.55, -2.3], [1.05, 1.05, 1]),
  ...bothSides((side) => [
    ...joint(sided('legFront', side), [
      limb(mirror(side, [0.9, 4.3, 1.05]), mirror(side, [1.3, 2.25, 1.55]), 0.52, 0.3, coat),
      limb(mirror(side, [1.3, 2.25, 1.55]), mirror(side, [1.35, 0.4, 1.45]), 0.3, 0.22, coatShade),
      block([0.55, 0.45, 0.75], dark, mirror(side, [1.35, 0.22, 1.55])),
      rock(0.34, coatPale, mirror(side, [1.3, 2.3, 1.55])),
      part(arc(0.34, 0.08, Math.PI * 2, 8), cyan, { at: mirror(side, [1.35, 0.7, 1.45]), turn: [Math.PI / 2, 0, 0], glow: 1.7 }),
    ]),
    ...joint(sided('legBack', side), [
      limb(mirror(side, [0.9, 4.4, -2.1]), mirror(side, [1.3, 2.4, -2.9]), 0.62, 0.3, coatShade),
      limb(mirror(side, [1.3, 2.4, -2.9]), mirror(side, [1.3, 0.4, -2.45]), 0.3, 0.22, coatShade),
      block([0.55, 0.45, 0.75], dark, mirror(side, [1.3, 0.22, -2.35])),
      part(arc(0.34, 0.08, Math.PI * 2, 8), cyan, { at: mirror(side, [1.3, 0.7, -2.48]), turn: [Math.PI / 2, 0, 0], glow: 1.7 }),
    ]),
    block([0.14, 0.9, 1.5], pink, mirror(side, [1.62, 4.55, -0.6]), [0.35, 0, 0], 1.2),
    ...joint('head', [
      spike(mirror(side, [0.55, 7.65, 1.5]), mirror(side, [1.55, 7.75, 1]), 0.3, coatShade),
      block([0.34, 0.2, 0.1], '#e8fcff', mirror(side, [0.45, 7.55, 2.45]), [0, side * 0.3, side * 0.35], 3.2),
    ]),
    ...joint(sided('antler', side), antler(side)),
  ]),
  ...joint('neck', [limb([0, 5.2, 1.4], [0, 7.3, 1.7], 0.85, 0.55, coatPale, 1, 7)]),
  ...[0, 1, 2, 3].flatMap((index) => {
    const ruff = spike([0, 6.6 - index * 0.55, 2.3 - index * 0.04], [0, 5.5 - index * 0.55, 2.75 - index * 0.1], 0.42 - index * 0.03, index % 2 ? coat : coatPale)
    return index < 2 ? joint('neck', [ruff]) : [ruff]
  }),
  ...joint('head', [
    rock(0.75, coat, [0, 7.5, 1.85], [1, 0.95, 1.05]),
    limb([0, 7.45, 2.2], [0, 6.85, 3.45], 0.52, 0.32, coatPale, 1, 6),
    block([0.5, 0.34, 0.34], dark, [0, 6.78, 3.55], [0.45, 0, 0]),
    orb(0.22, pink, [0, 8.15, 2.3], [1, 1.5, 0.6], 2.4),
  ]),
  ...joint('tail', [spike([0, 4.9, -3.3], [0, 5.7, -4.1], 0.55, coatPale)]),
  ...joint('neck', [
    part(tube(0.95, 1.1, 0.22, 8), dark, { at: [0, 6, 1.55], turn: [0.14, 0, 0] }),
    orb(0.28, cyan, [0, 5.75, 2.65], [1, 1.3, 1], 2.2),
  ]),
  rock(0.55, coatShade, [0, 6, -0.5], [1.1, 0.7, 1.6]),
]

export const look: Creature = { build: whiteElk, gait: { style: 'stomp', height: 0.35 }, burst: { colour: pink, glow: 1.8 }, rig }
