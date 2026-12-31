import type { Creature } from '../../scene/creatures/creature'
import { goblinDark, goblinSkin, gold, iron, ivory, leather, wood } from '../../scene/creatures/models/goblinBody'
import { bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { band, block, eyes, limb, mirror, orb, rock, spike } from '../../scene/creatures/shapes'

const brute = () => [
  ...bothSides((side) => [
    part(tube(0.4, 0.5, 1.2), goblinDark, { at: mirror(side, [0.65, 0.6, 0]) }),
    part(cone(0.42, 1.6, 4), goblinSkin, { at: mirror(side, [1.3, 3.85, 0.3]), turn: [0, 0, -side * 1.35], stretch: [1, 1, 0.45] }),
    spike(mirror(side, [0.3, 3.05, 1.45]), mirror(side, [0.45, 3.65, 1.65]), 0.14, ivory, 1.2),
    rock(0.6, leather, mirror(side, [1.25, 3, -0.1])),
    spike(mirror(side, [1.35, 3.35, -0.1]), mirror(side, [1.85, 4.05, -0.2]), 0.2, ivory),
    rock(0.45, goblinSkin, mirror(side, [1.9, 1.35, 0.6])),
  ]),
  limb([-1.25, 2.85, 0], [-1.9, 1.4, 0.55], 0.38, 0.42, goblinSkin),
  limb([1.25, 2.85, 0], [1.9, 1.5, 0.65], 0.38, 0.42, goblinSkin),
  rock(1.3, goblinDark, [0, 2.1, 0], [1.1, 1.05, 0.95]),
  rock(1.05, leather, [0, 2.6, -0.45], [1.25, 0.9, 1]),
  band(1.25, 0.2, leather, [0, 1.6, 0]),
  orb(0.3, gold, [0, 1.6, 1.35], [1, 1, 0.5], 1.3),
  orb(0.85, goblinSkin, [0, 3.35, 0.7], [1.1, 0.9, 1]),
  part(tube(0.45, 0.82, 0.55, 7), iron, { at: [0, 4, 0.55] }),
  spike([0, 4.2, 0.55], [0, 4.85, 0.35], 0.22, ivory, 1.2),
  block([1.1, 0.18, 0.3], goblinDark, [0, 3.78, 1.22]),
  ...eyes('#ffe14d', 0.32, 3.52, 1.6, 0.27, 3),
  spike([0, 3.3, 1.45], [0, 3.15, 1.95], 0.2, goblinDark),
  limb([2.1, 0.8, 1.3], [1.2, 4.3, -1.3], 0.24, 0.55, wood, 1, 7),
  limb([1.35, 3.8, -0.95], [2.3, 4.5, -0.8], 0.18, 0.1, wood),
  rock(0.45, '#3fae5a', [2.4, 4.65, -0.8]),
  rock(0.4, '#3fae5a', [1.1, 4.75, -1.55]),
  part(tube(0.5, 0.56, 0.12, 7), '#d9b26f', { at: [1.19, 4.34, -1.33], turn: [-0.62, 0, 0.21] }),
]

export const look: Creature = { build: brute, gait: { style: 'lumber', height: 0.4 }, burst: { colour: '#d6a0ff', glow: 0.8 } }
