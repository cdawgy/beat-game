import type { Creature } from '../../scene/creatures/creature'
import { boarMane, goblinDark, goblinSkin, gold, iron, leather } from '../../scene/creatures/models/goblinBody'
import { bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { band, block, eyes, mirror, orb, spike } from '../../scene/creatures/shapes'

const runt = () => [
  ...bothSides((side) => [
    block([0.2, 0.25, 0.24], goblinDark, mirror(side, [0.17, 0.12, 0])),
    part(cone(0.2, 0.7, 4), goblinSkin, { at: mirror(side, [0.55, 0.68, 0]), turn: [0, 0, -side * 1.35], stretch: [1, 1, 0.45] }),
  ]),
  orb(0.28, leather, [0, 0.4, 0]),
  orb(0.38, goblinSkin, [0, 0.74, 0.06]),
  ...eyes('#ffe14d', 0.15, 0.76, 0.42, 0.13),
  part(tube(0.28, 0.42, 0.34, 8), iron, { at: [0, 1.08, 0] }),
  band(0.43, 0.05, gold, [0, 0.94, 0]),
  block([0.6, 0.09, 0.1], boarMane, [0.5, 1.14, 0], [0, 0, 0.2]),
  spike([0.35, 0.45, 0.2], [0.6, 0.85, 0.55], 0.07, '#dfe8f5', 1.2),
]

export const look: Creature = { build: runt, gait: { style: 'hop', height: 0.8 }, burst: { colour: '#ffe08a', glow: 0.5 } }
