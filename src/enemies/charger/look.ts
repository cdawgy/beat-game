import type { Creature } from '../../scene/creatures/creature'
import { blue, boarMane, goblinDark, goblinSkin, gold, iron, ivory, leather, wood } from '../../scene/creatures/models/goblinBody'
import { bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { block, eyes, limb, mirror, orb, rock, sheet, spike } from '../../scene/creatures/shapes'

const boarHide = '#8a5530'

const boarRider = () => [
  rock(0.8, boarHide, [0, 0.95, -0.15], [0.95, 0.9, 1.5]),
  rock(0.54, boarHide, [0, 0.9, 1.15], [0.95, 0.9, 1.1]),
  part(tube(0.24, 0.32, 0.45), '#e09a7a', { at: [0, 0.78, 1.72], turn: [Math.PI / 2, 0, 0] }),
  ...[-1.2, -0.85].map((z) => spike([0, 1.5, z], [0, 2, z - 0.3], 0.2, boarMane)),
  ...bothSides((side) => [
    spike(mirror(side, [0.32, 0.72, 1.6]), mirror(side, [0.75, 1.35, 2.05]), 0.14, ivory, 1.2),
    spike(mirror(side, [0.3, 1.2, 1.05]), mirror(side, [0.6, 1.65, 0.9]), 0.16, boarMane),
    block([0.13, 0.12, 0.08], '#ffd23f', mirror(side, [0.22, 1.16, 1.63]), [0, 0, 0], 2.6),
    block([0.28, 0.6, 0.3], boarMane, mirror(side, [0.45, 0.3, 0.6])),
    block([0.28, 0.6, 0.3], boarMane, mirror(side, [0.45, 0.3, -0.85])),
    limb(mirror(side, [0.3, 1.9, -0.25]), mirror(side, [0.8, 1.2, 0.15]), 0.13, 0.11, goblinDark),
    part(cone(0.18, 0.65, 4), goblinSkin, { at: mirror(side, [0.55, 2.62, -0.1]), turn: [0, 0, -side * 1.3], stretch: [1, 1, 0.45] }),
  ]),
  block([1.15, 0.2, 0.9], blue, [0, 1.62, -0.2]),
  orb(0.36, leather, [0, 1.95, -0.25]),
  orb(0.38, goblinSkin, [0, 2.45, -0.1]),
  ...eyes('#ffe14d', 0.14, 2.52, 0.24, 0.12),
  part(tube(0.18, 0.34, 0.3, 6), iron, { at: [0, 2.8, -0.12] }),
  limb([0.75, 0.8, -0.7], [0.75, 3.5, 0.3], 0.06, 0.06, wood),
  spike([0.75, 3.45, 0.28], [0.75, 4, 0.48], 0.13, '#eef4ff', 1.3),
  sheet([[0.75, 3.35, 0.22], [0.75, 2.75, 0], [0.75, 2.95, -0.9], [0.75, 3.35, -0.75]], gold, 1.2),
]

export const look: Creature = { build: boarRider, gait: { style: 'gallop', height: 0.55 }, scale: 0.95, burst: { colour: '#ff8f4a', glow: 0.7 } }
