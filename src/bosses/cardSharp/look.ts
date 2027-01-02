import type { Creature } from '../../scene/creatures/creature'
import { bothSides, part, tube, type Triple } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { block, limb, mirror, orb, sheet, spike } from '../../scene/creatures/shapes'
import { rig } from './motion'

const ivory = '#e8e0cc'
const gold = '#ffd76a'
const pink = '#ff86d0'
const ink = '#2a1c44'
const plum = '#8a4ab0'
const plumDark = '#5c2c80'

const card = (width: number, height: number, at: Triple, turn: Triple, face: string, suit: string, thickness = 0.14) => [
  block([width, height, thickness], face, at, turn, 1.1),
  block([Math.min(width, height) * 0.36, Math.min(width, height) * 0.36, thickness + 0.04], suit, at, [turn[0], turn[1], turn[2] + Math.PI / 4], 1.7),
]

const deck = () =>
  [-4, -3, -2, -1, 0, 1, 2, 3, 4].flatMap((step) => {
    const angle = step * 0.34
    return card(0.95, 2.1, [Math.sin(angle) * 2.5, 4.7 + Math.cos(angle) * 2.1, -1.35 - Math.abs(step) * 0.12], [-0.22, step * 0.14, -angle], step % 2 ? ivory : plum, step % 2 ? (step > 0 ? pink : ink) : gold)
  })

const shuffle = () =>
  [1.7, 2.15, 2.65, 3.14, 3.63, 4.13, 4.58].flatMap((angle, index) => {
    const parts = card(0.75, 1.1, [Math.sin(angle) * 2.3, 2.6 + Math.sin(angle * 3) * 0.35, Math.cos(angle) * 2.3], [0, angle, index % 2 ? 0.3 : -0.2], index % 2 ? pink : ivory, index % 2 ? ivory : ink, 0.1)
    return index % 2 ? parts : joint(`card${index / 2}`, parts)
  })

const fan = (side: number) => [0, 1, 2, 3, 4].flatMap((index) => {
  const angle = -0.5 + index * 0.34
  return card(0.55, 1.35, mirror(side, [2.95 + Math.cos(angle) * 0.9, 3.9 + Math.sin(angle) * 0.9, 0.35 + index * 0.13]), [0, side * -0.35, side * (angle - Math.PI / 2)], index % 2 ? pink : ivory, index % 2 ? ivory : ink, 0.08)
})

const coat = () => [
  part(tube(0.72, 1.05, 1.9, 8), plum, { at: [0, 4.05, -0.1], stretch: [1.15, 1, 0.78] }),
  part(tube(0.92, 1.75, 2, 8), plumDark, { at: [0, 2.25, -0.22], stretch: [1.05, 1, 0.82] }),
  part(tube(1.79, 1.83, 0.16, 8), gold, { at: [0, 1.28, -0.22], stretch: [1.05, 1, 0.82], glow: 1.2 }),
  part(tube(1, 1, 0.26, 8), ink, { at: [0, 3.15, -0.12], stretch: [1.1, 1, 0.82] }),
  ...bothSides((side) => [
    sheet([mirror(side, [0.35, 3, -1.2]), mirror(side, [1.3, 3, -0.9]), mirror(side, [2, 0.7, -1.7]), mirror(side, [1.1, 1.1, -2.2]), mirror(side, [0.2, 0.6, -2])], plum, 1.1),
    spike(mirror(side, [0.55, 4.9, -0.15]), mirror(side, [1.35, 6, -0.6]), 0.4, plumDark),
    block([0.3, 1.9, 0.18], gold, mirror(side, [0.55, 4.05, 0.72]), [-0.12, 0, side * -0.18], 1.3),
  ]),
  ...card(1, 1.75, [0, 4.05, 0.72], [-0.1, 0, 0], ivory, pink, 0.3),
  ...[3.5, 2.7, 2].map((y) => orb(0.13, gold, [0, y, 0.8 + (3.5 - y) * 0.2], [1, 1, 1], 2)),
]

const cardSharp = () => [
  ...bothSides((side) => [
    block([0.55, 1.6, 0.55], ink, mirror(side, [0.55, 0.95, 0]), [0, 0, side * 0.14]),
    block([0.14, 1.4, 0.08], gold, mirror(side, [0.6, 0.95, 0.29]), [0, 0, side * 0.14], 1.3),
    block([0.75, 0.3, 1.2], gold, mirror(side, [0.7, 0.15, 0.25]), [0, 0, 0], 1.2),
    orb(0.62, plum, mirror(side, [1.05, 4.85, -0.1]), [1.1, 0.85, 1.05]),
    limb(mirror(side, [1.15, 4.85, -0.05]), mirror(side, [2.05, 3.9, 0.1]), 0.45, 0.34, plum),
    limb(mirror(side, [2.05, 3.9, 0.1]), mirror(side, [2.9, 4.1, 0.5]), 0.32, 0.44, plumDark),
    limb(mirror(side, [2.82, 4.08, 0.45]), mirror(side, [3.02, 4.13, 0.57]), 0.5, 0.5, gold, 1.3),
    orb(0.3, ivory, mirror(side, [3.15, 4.15, 0.65]), [1, 1, 1], 1.2),
    ...card(0.95, 0.4, mirror(side, [1.15, 5.3, -0.05]), [0, 0, side * -0.25], ivory, pink, 0.7),
    ...joint(sided('fan', side), fan(side)),
  ]),
  ...coat(),
  ...joint('deck', deck()),
  ...shuffle(),
  ...card(1.15, 1.35, [0, 5.95, 0.05], [0, 0, 0], ivory, ivory, 0.7),
  block([0.3, 0.12, 0.12], '#fff6c0', [-0.25, 6.08, 0.42], [0, 0, -0.3], 3.6),
  block([0.3, 0.12, 0.12], '#fff6c0', [0.25, 6.08, 0.42], [0, 0, 0.3], 3.6),
  block([0.55, 0.09, 0.1], pink, [0, 5.6, 0.42], [0, 0, 0.12], 2.4),
  block([0.3, 0.3, 0.2], pink, [-0.2, 5.15, 0.55], [0, 0, 0.8], 1.8),
  block([0.3, 0.3, 0.2], pink, [0.2, 5.15, 0.55], [0, 0, -0.8], 1.8),
  ...joint('hat', [
    part(tube(1, 1, 0.16, 10), ink, { at: [0, 6.85, -0.4], turn: [-0.3, 0, 0.08] }),
    part(tube(0.68, 0.62, 1.3, 10), ink, { at: [-0.05, 7.5, -0.6], turn: [-0.3, 0, 0.08] }),
    part(tube(0.66, 0.66, 0.26, 10), gold, { at: [0, 7.08, -0.47], turn: [-0.3, 0, 0.08], glow: 1.6 }),
    ...card(0.45, 0.65, [0.75, 7.55, -0.2], [0, 0.4, -0.55], ivory, pink, 0.1),
  ]),
  ...joint('cane', [
    limb([-3.15, 4.15, 0.65], [-3.3, 2.2, 0.75], 0.08, 0.08, gold, 1.4),
    orb(0.26, gold, [-3.32, 2.02, 0.75], [1, 1, 1], 2.6),
  ]),
]

export const look: Creature = { build: cardSharp, gait: { style: 'hover', height: 0.35, elevation: 0.3 }, scale: 1.05, burst: { colour: ivory, glow: 1.6 }, rig }
