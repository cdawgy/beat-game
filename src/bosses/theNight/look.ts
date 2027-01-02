import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, ringOf, rock, sheet, spike } from '../../scene/creatures/shapes'

const cloak = '#453a78'
const cloakDark = '#2a2252'
const lining = '#6a5cac'
const deadStar = '#c8c8dc'
const eye = '#f4ecff'

const theNight = () => [
  ...joint('skirt', [part(cone(2.1, 3.6, 10), cloakDark, { at: [0, 2.5, -0.2] })]),
  part(tube(0.9, 1.6, 1.5, 9), cloak, { at: [0, 4.4, -0.2] }),
  ...joint('hood', [
    part(cone(1.35, 2, 8), cloak, { at: [0, 6.2, -0.5], turn: [-0.3, 0, 0] }),
    part(arc(1, 0.26, Math.PI * 2, 10), lining, { at: [0, 5.75, 0.45], stretch: [0.95, 1.15, 1] }),
    orb(0.88, '#05030c', [0, 5.75, 0.1], [0.95, 1.1, 0.7]),
    part(arc(0.5, 0.07, Math.PI, 8), lining, { at: [0, 5.85, 0.78], turn: [0, 0, Math.PI] }),
  ]),
  ...joint('eye', [
    block([0.68, 0.13, 0.08], eye, [0, 5.55, 0.82], [0, 0, 0], 3.4),
    ...[-0.24, 0, 0.24].map((x) => spike([x, 5.48, 0.82], [x * 1.25, 5.18, 0.88], 0.045, deadStar)),
  ]),
  ...joint('crown', ringOf(7, (angle, index) => [
    rock(0.22 + (index % 2) * 0.08, deadStar, [Math.sin(angle) * 1.7, 7.65 + (index % 2) * 0.3, Math.cos(angle) * 1.2 - 0.4]),
    spike([Math.sin(angle) * 1.7, 7.85 + (index % 2) * 0.3, Math.cos(angle) * 1.2 - 0.4], [Math.sin(angle) * 2.05, 8.55 + (index % 2) * 0.35, Math.cos(angle) * 1.45 - 0.4], 0.13, '#8880a8'),
  ]).flat()),
  ...joint('crown', [part(arc(1.7, 0.06, Math.PI * 2, 14), '#8880a8', { at: [0, 7.6, -0.4], turn: [Math.PI / 2, 0, 0], stretch: [1, 1, 0.72] })]),
  ...bothSides((side) => [
    ...joint(sided('cloak', side), [
      sheet([mirror(side, [0.8, 5.1, -0.4]), mirror(side, [3.4, 6, -0.9]), mirror(side, [4.4, 4.4, -0.8]), mirror(side, [3.4, 4.2, -0.9]), mirror(side, [4, 2.6, -1]), mirror(side, [2.7, 2.9, -1]), mirror(side, [3, 0.5, -1.4]), mirror(side, [1.7, 1.8, -1.1]), mirror(side, [1.4, 0.2, -1.3]), mirror(side, [0.6, 2.6, -0.8])], cloakDark),
      sheet([mirror(side, [0.8, 4.9, 0]), mirror(side, [2.8, 5.1, 0.2]), mirror(side, [3.3, 3.2, 0.5]), mirror(side, [2.6, 3.7, 0.5]), mirror(side, [2.4, 2.5, 0.6]), mirror(side, [1.4, 3.6, 0.3])], cloak),
      spike(mirror(side, [1.1, 5, -0.2]), mirror(side, [2.3, 6.6, -0.5]), 0.36, lining),
      limb(mirror(side, [1.6, 1.3, -0.4]), mirror(side, [2.6, 0.2, 0.2]), 0.34, 0.05, cloakDark),
      orb(0.16, deadStar, mirror(side, [2.7, 2.6, 0.9]), [1, 1, 1], 1.7),
    ]),
    ...joint('skirt', [spike(mirror(side, [0.55, 0.9, 0.9]), mirror(side, [0.95, 0.1, 1.5]), 0.3, cloak)]),
  ]),
  ...joint('skirt', [block([0.16, 2.6, 0.1], lining, [0, 2.7, 1.2], [-0.4, 0, 0])]),
]

export const look: Creature = { build: theNight, gait: { style: 'hover', height: 0.35, elevation: 0.35 }, burst: { colour: '#c0b0ff', glow: 1.8 }, rig }
