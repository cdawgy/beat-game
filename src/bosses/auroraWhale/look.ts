import type { Creature } from '../../scene/creatures/creature'
import { bothSides, type Triple } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, rock, sheet, spike } from '../../scene/creatures/shapes'

const back = '#6478c0'
const backDark = '#46509c'
const belly = '#a4b4dc'
const mint = '#7affb0'
const violet = '#c08aff'
const night = '#1c1c48'

const blade = (side: number, root: Triple, [x, y, z]: Triple, width: number, colour: string) => [
  sheet([mirror(side, root), mirror(side, [(root[0] + x) / 2, (root[1] + y) / 2 + 0.1, (root[2] + z) / 2 + width]), mirror(side, [x, y, z]), mirror(side, [(root[0] + x) / 2 - 0.2, (root[1] + y) / 2 - 0.1, (root[2] + z) / 2 - width * 0.4])], colour, 1.25),
  limb(mirror(side, root), mirror(side, [x, y, z]), 0.14, 0.04, colour, 1.9, 4),
]

const fins = (side: number) => [
  limb(mirror(side, [1.3, 2.4, 1.1]), mirror(side, [2.5, 2.6, 0.7]), 0.55, 0.35, back, 1, 6),
  ...blade(side, [2.2, 2.6, 0.9], [4.6, 4.4, 1.3], 0.7, mint),
  ...blade(side, [2.2, 2.6, 0.7], [4.9, 3, -0.7], 0.65, mint),
  ...blade(side, [2, 2.5, 0.4], [3.8, 1.3, -2.2], 0.55, violet),
  ...blade(side, [0.7, 3, -2.3], [2.4, 3.6, -3.7], 0.5, violet),
]

const flukes = (side: number) => [
  limb(mirror(side, [0.1, 4, -5]), mirror(side, [1.7, 5.3, -5.8]), 0.55, 0.3, back, 1, 6),
  spike(mirror(side, [1.6, 5.2, -5.75]), mirror(side, [3.1, 5.3, -6.3]), 0.35, violet, 1.5),
  spike(mirror(side, [1.2, 4.9, -5.6]), mirror(side, [2.2, 4.1, -6.4]), 0.3, mint, 1.5),
]

const auroraWhale = () => [
  rock(2.1, back, [0, 3.1, 1.2], [1, 0.95, 1.25]),
  rock(1.65, back, [0, 3.1, -1.2], [1, 0.95, 1.35]),
  ...joint('tail', [
    rock(1.05, backDark, [0, 3.25, -3.1], [0.9, 0.95, 1.45]),
    limb([0, 3.3, -3.8], [0, 4.1, -5.05], 0.7, 0.4, back, 1, 7),
  ]),
  ...joint('jaw', [rock(1.6, belly, [0, 2.25, 1.55], [1.05, 0.72, 1.3])]),
  rock(1.1, belly, [0, 2.3, -0.8], [1, 0.7, 1.45]),
  ...joint('jaw', [-0.9, -0.3, 0.3, 0.9].map((x) => block([0.16, 0.12, 2.5], backDark, [x, 1.3 + Math.abs(x) * 0.2, 1.7], [-0.08, 0, 0]))),
  rock(1.55, backDark, [0, 3.55, 2.5], [1.05, 0.75, 1]),
  ...joint('jaw', [block([2.5, 0.3, 0.9], night, [0, 2.55, 3.35], [0.15, 0, 0])]),
  ...bothSides((side) => [
    orb(0.34, night, mirror(side, [1.72, 3.1, 2.65])),
    orb(0.19, '#e0fff0', mirror(side, [1.95, 3.15, 2.82]), [1, 1, 1], 2.6),
    ...joint('lights', [1.7, 0.5, -0.7, -1.9].map((z, index) => orb(0.2 - index * 0.015, index % 2 ? violet : mint, mirror(side, [2.02 - index * 0.14, 3.35, z]), [0.5, 1, 1], 2))),
    ...joint(sided('fin', side), fins(side)),
    ...joint('flukes', flukes(side)),
  ]),
  ...[0, 1, 2, 3].flatMap((index) => {
    const crest = spike([0, 4.8 - index * 0.25, 0.7 - index * 1.05], [0, 6.1 - index * 0.35, -0.1 - index * 1.1], 0.4, index % 2 ? violet : mint, 1.5)
    return index < 3 ? [crest] : joint('tail', [crest])
  }),
  ...joint('horn', [
    spike([0, 4.55, 2.6], [0, 5.6, 2.75], 0.22, belly),
    orb(0.3, mint, [0, 5.8, 2.77], [1, 1.3, 1], 2.4),
  ]),
]

export const look: Creature = { build: auroraWhale, gait: { style: 'hover', height: 0.35 }, scale: 0.95, burst: { colour: mint, glow: 2 }, rig }
