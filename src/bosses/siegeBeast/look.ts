import type { Creature } from '../../scene/creatures/creature'
import { bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { band, block, limb, mirror, orb, rock, sheet, spike } from '../../scene/creatures/shapes'

const hide = '#c08a52'
const hideDark = '#7a5030'
const mane = '#38241c'
const tusk = '#fff0c8'
const timber = '#d8a85c'
const timberDark = '#94683a'
const iron = '#9a9aa8'
const gold = '#ffc83c'

const siegeBeast = () => [
  orb(1.55, hide, [0, 1.9, -0.3], [1, 0.95, 1.35]),
  orb(1.15, hideDark, [0, 2.3, 0.8], [1.15, 1, 0.9]),
  ...joint('head', [
    orb(0.85, hide, [0, 1.75, 2], [1, 0.95, 1.05]),
    part(tube(0.34, 0.5, 0.75, 7), hideDark, { at: [0, 1.45, 2.95], turn: [Math.PI / 2, 0, 0] }),
    band(0.3, 0.09, iron, [0, 1.15, 3.3], 1.2),
    part(cone(0.26, 0.6, 5), gold, { at: [0, 2.75, 2.15], glow: 1.4 }),
  ]),
  ...[0.2, -0.35, -0.9].map((z, index) => spike([0, 3.1 - index * 0.1, z + 0.9], [0, 3.95 - index * 0.2, z + 0.4], 0.3, mane)),
  ...bothSides((side) => [
    limb(mirror(side, [0.9, 1.5, 0.9]), mirror(side, [1.1, 0.25, 1.15]), 0.46, 0.32, hideDark),
    block([0.6, 0.3, 0.7], mane, mirror(side, [1.1, 0.15, 1.2])),
    ...joint('legs', [
      limb(mirror(side, [0.9, 1.5, -1.5]), mirror(side, [1.1, 0.25, -1.65]), 0.5, 0.32, hideDark),
      block([0.6, 0.3, 0.7], mane, mirror(side, [1.1, 0.15, -1.6])),
    ]),
    ...joint(sided('tusk', side), [
      limb(mirror(side, [0.45, 1.45, 2.6]), mirror(side, [1.15, 1.55, 3.3]), 0.22, 0.16, tusk, 1.15),
      spike(mirror(side, [1.15, 1.55, 3.3]), mirror(side, [1.1, 2.55, 3.35]), 0.17, tusk, 1.15),
    ]),
    ...joint('head', [
      spike(mirror(side, [0.55, 2.3, 1.8]), mirror(side, [1.3, 3, 1.5]), 0.3, hide),
      block([0.24, 0.16, 0.12], gold, mirror(side, [0.36, 2.1, 2.78]), [0, 0, side * 0.3], 3),
    ]),
    ...joint('frame', [
      limb(mirror(side, [0.95, 2.6, -0.7]), mirror(side, [0.45, 4.7, -0.7]), 0.2, 0.16, timber),
      part(tube(0.55, 0.55, 0.24, 8), timberDark, { at: mirror(side, [1.45, 2.85, -1.5]), turn: [0, 0, Math.PI / 2] }),
    ]),
  ]),
  ...joint('frame', [
    block([2.5, 0.3, 2.4], timberDark, [0, 3.15, -0.8]),
    limb([-0.9, 4.7, -0.7], [0.9, 4.7, -0.7], 0.14, 0.14, iron),
  ]),
  ...joint('arm', [
    limb([0, 3.6, 0.8], [0, 6.2, -2.7], 0.24, 0.15, timber),
    limb([0, 6.2, -2.7], [0, 5.1, -3.4], 0.05, 0.05, tusk),
    rock(0.62, '#8a7460', [0, 4.85, -3.55]),
    orb(0.2, gold, [0, 4.85, -2.95], [1, 1, 1], 3),
    sheet([[0, 6.1, -2.55], [0, 5.2, -1.9], [0.9, 5.35, -2.1], [0.6, 5.7, -2.35]], '#e8b038', 1.3),
  ]),
  ...joint('weight', [block([1, 0.9, 0.9], iron, [0, 3.5, 0.95])]),
  limb([0, 1.9, -2.3], [0, 2.7, -2.9], 0.14, 0.05, mane),
]

export const look: Creature = { build: siegeBeast, gait: { style: 'gallop', height: 0.45 }, scale: 1.1, burst: { colour: '#ffc83c', glow: 1.7 }, rig }
