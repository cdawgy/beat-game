import type { Creature } from '../../scene/creatures/creature'
import { goblinDark, goblinSkin, ivory, leather, wood } from '../../scene/creatures/models/goblinBody'
import { bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../../scene/creatures/shapes'

const gold = '#ffc82e'
const royalPurple = '#7a2fc4'
const ermine = '#f4ecd8'
const gem = '#4fe3ff'

const goblinKing = () => [
  ...bothSides((side) => [
    ...joint(sided('leg', side), [part(tube(0.55, 0.7, 1.5), goblinDark, { at: mirror(side, [0.85, 0.75, 0]) }), block([1.1, 0.5, 1.4], leather, mirror(side, [0.9, 0.25, 0.25]))]),
    ...joint('head', [
      part(cone(0.55, 2.4, 4), goblinSkin, { at: mirror(side, [2.05, 5.05, 0.3]), turn: [0, 0, -side * 1.3], stretch: [1, 1, 0.45] }),
      orb(0.16, gold, mirror(side, [2.4, 4.6, 0.4]), [1, 1, 1], 1.6),
      spike(mirror(side, [0.45, 3.9, 1.95]), mirror(side, [0.75, 4.95, 2.25]), 0.22, ivory, 1.3),
    ]),
    rock(0.9, gold, mirror(side, [1.95, 3.95, -0.1]), [1.1, 0.75, 1.1], 1.1),
    spike(mirror(side, [2.15, 4.35, -0.1]), mirror(side, [3, 5.3, -0.2]), 0.3, gold, 1.4),
    ...joint(sided('arm', side), [rock(0.65, goblinSkin, mirror(side, [2.8, 1.75, 1]))]),
  ]),
  ...joint('armLeft', [limb([-1.95, 3.8, 0], [-2.8, 1.8, 0.95], 0.5, 0.55, goblinSkin)]),
  ...joint('armRight', [limb([1.95, 3.8, 0], [2.8, 1.9, 1.05], 0.5, 0.55, goblinSkin)]),
  rock(1.85, goblinSkin, [0, 2.75, 0], [1.15, 1.05, 0.95]),
  band(1.85, 0.3, gold, [0, 2.1, 0], 1.2),
  orb(0.45, gem, [0, 2.1, 2.05], [1, 1, 0.5], 2.6),
  ...joint('head', [orb(1.15, goblinSkin, [0, 4.35, 0.95], [1.15, 0.92, 1]), block([1.55, 0.22, 0.35], goblinDark, [0, 4.98, 1.65]), ...eyes('#ffe14d', 0.44, 4.58, 2.12, 0.38, 3.4), spike([0, 4.35, 1.95], [0, 4.1, 2.75], 0.3, goblinDark)]),
  ...joint('crown', [
    part(tube(1.15, 1, 0.6, 9), gold, { at: [0, 5.35, -0.05], glow: 1.2 }),
    ...ringOf(7, (angle) => spike([Math.sin(angle) * 1, 5.55, Math.cos(angle) - 0.05], [Math.sin(angle) * 1.45, 6.65, Math.cos(angle) * 1.45 - 0.05], 0.26, gold, 1.35)),
    orb(0.34, gem, [0, 5.35, 1.15], [1, 1, 1], 2.6),
    orb(0.3, '#e05aff', [0, 5.85, -0.05], [1, 1, 1], 2.6),
  ]),
  rock(0.7, ermine, [0, 3.9, -1.2], [2.6, 0.7, 1]),
  ...joint('cape', [sheet([[0, 4.1, -1.5], [-2.1, 3.9, -1.3], [-2.9, 0.3, -3], [-1, 0.6, -2.7], [0, 0.2, -3.3], [1, 0.6, -2.7], [2.9, 0.3, -3], [2.1, 3.9, -1.3]], royalPurple)]),
  ...joint('mace', [
    limb([3, 0.2, 1.6], [2.55, 6, 0.6], 0.2, 0.2, wood),
    band(0.75, 0.16, gold, [2.55, 6, 0.6], 1.3),
    rock(0.62, '#6a5f8a', [2.55, 6, 0.6]),
    ...ringOf(5, (angle) => spike([2.55, 6, 0.6], [2.55 + Math.sin(angle) * 1.25, 6, 0.6 + Math.cos(angle) * 1.25], 0.2, gold, 1.5)),
    spike([2.55, 6.3, 0.55], [2.5, 7.4, 0.4], 0.24, gold, 1.7),
  ]),
]

export const look: Creature = { build: goblinKing, gait: { style: 'lumber', height: 0.45 }, scale: 1.3, burst: { colour: '#c4f23a', glow: 1.7 }, rig }
