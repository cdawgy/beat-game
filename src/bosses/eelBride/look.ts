import type { Creature } from '../../scene/creatures/creature'
import { cone, part } from '../../scene/creatures/parts'
import { joint } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { band, block, eyes, limb, mirror, orb, ringOf, sheet, spike } from '../../scene/creatures/shapes'

const skin = '#2fd0c0'
const belly = '#d8fff0'
const veil = '#fff6e8'
const veilShade = '#ffdca0'
const amber = '#ffc23a'

const spine: [number, number, number][] = [[1.9, 0.35, -2.6], [0.3, 0.45, -3.2], [-1.6, 0.6, -2.3], [-1.7, 1.1, -0.5], [0, 1.6, 0.1], [0.9, 2.7, -0.2], [0.2, 3.9, 0.1], [0, 4.7, 0.8]]
const girth = [0.14, 0.32, 0.48, 0.62, 0.75, 0.7, 0.6, 0.55]

const partAlong = (index: number) => (index < 2 ? 'tailTip' : index < 3 ? 'tail' : 'trunk')

const eelBride = () => [
  ...spine.slice(1).flatMap((end, index) => joint(index === 0 ? 'tailTip' : index < 3 ? 'tail' : 'trunk', [limb(spine[index], end, girth[index], girth[index + 1], skin, 1, 7)])),
  ...spine.slice(3, 7).map(([x, y, z], index) => orb(girth[index + 3] * 0.82, belly, [x, y - 0.1, z + 0.25])),
  ...spine.slice(1, 7).flatMap(([x, y, z], index) => joint(partAlong(index + 1), [orb(0.16, amber, [x, y + 0.45, z + 0.35], [1, 1, 1], 2)])),
  ...joint('head', [
    orb(0.75, skin, [0, 4.85, 1], [1, 0.9, 1.2]),
    spike([0, 4.65, 1.5], [0, 4.45, 2.7], 0.42, skin),
    ...[2, 2.25].map((z) => spike([0, 4.5, z], [0, 4.2, z + 0.05], 0.07, '#ffffff')),
    ...eyes(amber, 0.42, 5.05, 1.68, 0.3, 3.4),
    band(0.5, 0.11, amber, [0, 5.55, 0.85], 1.5),
    ...ringOf(5, (angle) => spike([Math.sin(angle) * 0.5, 5.55, Math.cos(angle) * 0.5 + 0.85], [Math.sin(angle) * 0.75, 6.25, Math.cos(angle) * 0.75 + 0.85], 0.12, amber, 1.6)),
    block([0.5, 0.14, 0.1], '#0a3038', [0, 4.42, 2.05]),
  ]),
  ...joint('jaw', [spike([0, 4.4, 1.5], [0, 3.95, 2.4], 0.3, belly)]),
  ...joint('veil', [
    sheet([[0, 5.7, 0.6], [-2.4, 4.6, -0.6], [-1.6, 4.1, -1], [-2.7, 2.5, -1.6], [-1.2, 2.9, -1.3], [-0.8, 1.4, -2], [0, 2.6, -1.6], [0.8, 1.4, -2], [1.2, 2.9, -1.3], [2.7, 2.5, -1.6], [1.6, 4.1, -1], [2.4, 4.6, -0.6], [0, 5.7, 0.6]], veil, 1.05),
    ...[-1, 1].flatMap((side) => [
      sheet([mirror(side, [0.5, 4.2, 0.5]), mirror(side, [2.3, 3.6, 0.7]), mirror(side, [1.7, 3.3, 0.6]), mirror(side, [2.1, 2.5, 0.5]), mirror(side, [0.6, 3.4, 0.3])], veilShade),
      sheet([mirror(side, [0.6, 5, 1]), mirror(side, [1.55, 5.45, 0.4]), mirror(side, [1.2, 4.6, 0.6])], veilShade, 1.2),
    ]),
    part(cone(0.9, 0.7, 9), veilShade, { at: [0, 3.55, 0.15] }),
  ]),
  ...ringOf(6, (angle) => orb(0.13, '#ffffff', [Math.sin(angle) * 0.65, 4.2, Math.cos(angle) * 0.55 + 0.4], [1, 1, 1], 1.8)),
  ...joint('tailTip', [-0.3, 0, 0.3].map((x) => spike([1.9 + x * 0.3, 0.35, -2.6], [2.7, 0.9 + x * 2, -2.6 + x], 0.14, amber))),
]

export const look: Creature = { build: eelBride, gait: { style: 'hover', height: 0.3, elevation: 0.15 }, scale: 1.05, burst: { colour: '#ffd070', glow: 1.7 }, rig }
